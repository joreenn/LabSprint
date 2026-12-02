import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { questions, subjects } from '../src/content/questions';
import { bocSeventhQuestions } from '../src/content/boc-seventh-questions';
import { validateQuestionBank } from '../src/content/validation';
import { editorialStatus } from '../src/content/editorial-review';
import { eligibleQuestions } from '../src/lib/practice-review';
import { referenceMixedSample } from '../src/lib/reference-sampling';

function stable(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(stable);
  if (value && typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([k, v]) => [k, stable(v)]),
    );
  return value;
}

test('BOC expansion preserves all 498 earlier question objects and their versioned references', () => {
  const baseline: Record<string, string> = JSON.parse(
    readFileSync('tests/fixtures/bank-v050-hashes.json', 'utf8'),
  );
  assert.equal(Object.keys(baseline).length, 498);
  const current = new Map(questions.map((q) => [q.id, q]));
  for (const [id, hash] of Object.entries(baseline)) {
    assert.ok(current.has(id), `Existing question removed: ${id}`);
    assert.equal(
      createHash('sha256')
        .update(JSON.stringify(stable(current.get(id))))
        .digest('hex'),
      hash,
      `Existing content/key/version/reference changed: ${id}`,
    );
  }
});

test('BOC additions reach the three priority subject/topic pools with explained source metadata', () => {
  assert.equal(bocSeventhQuestions.length, 54);
  assert.ok(questions.length >= 552);
  assert.deepEqual(validateQuestionBank(questions, subjects), []);
  for (const subjectId of ['urine-body-fluids', 'chemistry', 'immunoserology-blood-banking']) {
    const added = bocSeventhQuestions.filter((q) => q.subjectId === subjectId);
    assert.equal(added.length, 18);
    const subjectPool = eligibleQuestions({ subjectId });
    const sampled = referenceMixedSample(subjectPool, subjectPool.length, () => 0.5);
    for (const q of added) {
      assert.ok(sampled.some((x) => x.id === q.id));
      assert.ok(eligibleQuestions({ subjectId, topic: q.topic }).some((x) => x.id === q.id));
      assert.equal(q.version, 1);
      assert.equal(q.source.edition, '7th edition (ASCP, 2022)');
      assert.equal(
        q.source.title,
        'BOC Study Guide: Clinical Laboratory Certification Examinations',
      );
      assert.match(q.source.chapter, new RegExp(`printed page ${q.source.pdfPage - 20}$`));
      assert.equal(q.options.length, 4);
      assert.ok(q.options.every((o) => o.rationale.trim().length >= 25));
      assert.notEqual(editorialStatus(q), 'approved');
    }
  }
  assert.deepEqual(
    [...new Set(bocSeventhQuestions.map((q) => q.source.pdfPage))].sort((a, b) => a - b),
    [
      95, 100, 102, 104, 109, 189, 190, 197, 201, 205, 207, 215, 263, 265, 272, 276, 278, 280, 283,
      285, 287, 292, 293, 295, 660, 661, 662, 665, 670, 677,
    ],
  );
});

test('BOC quantitative keys apply stated units, dilution and rate rather than regrading old questions', () => {
  const correct = (id: string) => {
    const q = bocSeventhQuestions.find((x) => x.id === id)!;
    return q.options.find((o) => o.id === q.correctOptionId)!.text;
  };
  const perMl = ((80 * 20) / (4 * 1 * 0.1)) * 1000;
  assert.equal(perMl, 4_000_000);
  assert.equal(correct('ubf-b7-012'), '4 million/mL');
  assert.equal(6 / 2, 3);
  assert.equal(correct('cc-b7-003'), '3 U');
  assert.equal(2 * 138 + 180 / 18 + 28 / 2.8, 296);
  assert.equal(correct('cc-b7-009'), '296 mOsm/kg');
});

test('BOC continuation leaves the first 36 items unchanged and verifies new numeric keys', () => {
  const baseline: Record<string, string> = JSON.parse(
    readFileSync('tests/fixtures/boc-first36-hashes.json', 'utf8'),
  );
  assert.equal(Object.keys(baseline).length, 36);
  const current = new Map(bocSeventhQuestions.map((q) => [q.id, q]));
  for (const [id, hash] of Object.entries(baseline)) {
    assert.equal(
      createHash('sha256')
        .update(JSON.stringify(stable(current.get(id))))
        .digest('hex'),
      hash,
      `First-batch item changed: ${id}`,
    );
  }
  const correct = (id: string) => {
    const q = current.get(id)!;
    return q.options.find((o) => o.id === q.correctOptionId)!.text;
  };
  assert.equal((18 / 120) * 8, 1.2);
  assert.equal(correct('cc-b7-013'), '1.2 g/dL');
  assert.ok(Math.abs(((0.1 + 0.7) / 0.1) * 2 * 2 - 32) < 1e-12);
  assert.equal(correct('ibb-b7-018'), '1:32');
});
