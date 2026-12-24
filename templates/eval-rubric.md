# Eval rubric for a model grader

[← Templates](README.md)

A prompt for using one model to grade another model's output. Model graders are fast and cheap, and they are only trustworthy after you have checked them against your own judgement on a sample.

```xml
<task>
You are grading the output of an AI system against a rubric. Judge only
what is in the output. Do not reward effort, length or confident tone.
</task>

<what_the_system_was_asked>
{the prompt or task description given to the system under test}
</what_the_system_was_asked>

<input>
{the specific input for this test case}
</input>

<output_to_grade>
{the system's output}
</output_to_grade>

<reference>
{a known-good answer, or the facts the answer must contain. Optional,
and grading is far more reliable with one.}
</reference>

<rubric>
Score each criterion as pass or fail.

1. {Correctness}: {what must be true. "States the refund window as 30 days."}
2. {Completeness}: {what must be present. "Mentions both the fee and the deadline."}
3. {Groundedness}: {every factual claim is supported by the provided documents}
4. {Format}: {matches the required structure exactly}
5. {Tone}: {concrete description. "No apology longer than one sentence."}
</rubric>

<instructions>
For each criterion, first quote the part of the output that decides it,
then give your verdict. If nothing in the output addresses a criterion,
that criterion fails.

Then return JSON only:

{
  "criteria": [
    {"name": "...", "evidence": "...", "verdict": "pass" | "fail"}
  ],
  "overall": "pass" | "fail",
  "summary": "one sentence on the most important problem, or 'none'"
}

Overall is pass only if every criterion passes.
</instructions>
```

## Making the grader trustworthy

1. **Grade 30 to 50 outputs yourself first.** Write down pass or fail and why.
2. **Run the grader on the same outputs.** Compare.
3. **Read every disagreement.** Either the rubric is vague or the grader is wrong. Fix the rubric.
4. **Prefer pass or fail to a 1-to-5 scale.** Graders and humans agree far more often on binary judgements.
5. **One grader per quality.** A single prompt that judges five things at once judges all of them worse.
6. **Use code where code works.** Exact match, regex, schema validation and test suites are cheaper and never drift.
7. **Re-check when you change models.** A grader is a prompt, and prompts behave differently across models.
