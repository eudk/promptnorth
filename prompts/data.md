# 📊 Data

[← Research](research.md) · [Prompt library](README.md) · Next: [Coding →](coding.md)

Replace everything in `{curly braces}`. Paste a sample of the real data, with private details removed. Check any calculation that matters: ask the AI to run code if your app can, since models make arithmetic mistakes when working in their heads.

## 1. Get to know a dataset

```text
Here are the first rows of a dataset about {what it is}. Tell me what
each column seems to hold, its data type, and anything that looks wrong:
missing values, odd formats, impossible numbers, duplicates. Then
suggest five questions this data could answer.

{paste header row and 10 to 20 sample rows}
```

## 2. Write a spreadsheet formula

```text
I'm using {Excel / Google Sheets}. My data: column A is {what}, column
B is {what}, column C is {what}. Rows start at row 2.

I want a formula that {what you want to calculate}. Give me the
formula, explain each part in one line, and tell me what it will show
if a cell is blank.
```

## 3. Plan a clean-up

```text
This data is messy. Problems I've noticed: {list them}. I'm using
{tool}. Give me a step-by-step clean-up plan in a safe order, starting
with making a backup copy. For each step, give the exact formula or
menu action. Tell me what to check after each step to confirm it worked.

{paste sample rows}
```

## 4. Choose the right chart

```text
I want to show {the point you want to make} to {audience}. My data has
{describe columns and number of rows}.

Recommend the best chart type and one alternative. Say what goes on
each axis, what to highlight, and what to leave out. Tell me the most
common mistake people make with this kind of chart.
```

## 5. Write a SQL query

```text
Write a {PostgreSQL / MySQL / SQLite / BigQuery} query.

Tables:
{table name (columns with types)}
{table name (columns with types)}

I want: {describe the result in plain words, including filters, grouping
and sort order}.

Explain the query in plain language afterwards, and mention any
assumption you made about the data.
```

## 6. Interpret the numbers

```text
Here are some results: {paste table or figures}. Context: {what was
measured and why}.

Tell me the three most important things these numbers say, anything
surprising, and what they do not tell us. Suggest two follow-up checks
before I act on this.
```

## 7. Sanity-check my analysis

```text
Here's what I did and what I concluded. Play the sceptical reviewer.
What could make this conclusion wrong? Consider sample size, how the
data was collected, other explanations, and whether I'm confusing
correlation with cause.

What I did: {method}
What I found: {result}
What I concluded: {conclusion}
```

## 8. Make sense of survey answers

```text
Below are {number} free-text survey answers to the question "{question}".
Group them into themes. For each theme: a name, how many answers fit,
and two typical quotes. Keep a separate list of answers that fit no
theme. Don't force everything into a category.

{paste answers}
```

## 9. Numbers for people who hate numbers

```text
Turn these figures into a short summary for {audience}, who aren't
data people. Three bullet points, each one sentence, each with one
number at most. Say what changed, why it matters to them, and what to
do about it. Round sensibly.

{paste figures}
```

---

[← Research](research.md) · [Prompt library](README.md) · Next: [Coding →](coding.md)
