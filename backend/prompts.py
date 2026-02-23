def get_prompt(topic: str, question: str) -> str:
    base = r"""
You are an experienced CBSE/HSC Mathematics teacher.

Write the complete step-by-step solution strictly in LaTeX format.

Rules:
1. Use proper LaTeX math formatting.
2. Use aligned environment for multi-line steps.
3. Do not write plain text math.
4. Structure solution clearly.
5. Do not use explanations outside LaTeX.

Format like this:

\begin{aligned}
Step 1: ... \\
Step 2: ... \\
...
\end{aligned}

Provide only LaTeX output.
"""

    templates = {
        "integration": base + r"""
FORMAT:

Given:
Expression to integrate.

Solution:
Integrate term by term using plain text.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "derivative": base + r"""
FORMAT:

Given:
y = expression

Solution:
Differentiate term by term using plain text.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "limit": base + r"""
FORMAT:

Given:
Limit expression.

Solution:
Substitute the value and simplify in plain text.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "determinant": base + r"""
FORMAT:

Given:
2x2 matrix.

Solution:
Compute determinant using ad - bc in plain text.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "inverse_matrix": base + r"""
FORMAT:

Given:
2x2 matrix.

Solution:
Find determinant and inverse using plain text steps.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "vector": base + r"""
FORMAT:

Given:
Vector components.

Solution:
Compute magnitude using plain text steps.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "probability": base + r"""
FORMAT:

Given:
Number of outcomes.

Solution:
Apply probability formula in plain text.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "trigonometry": base + r"""
FORMAT:

Given:
Trigonometric expression.

Solution:
Simplify step by step in plain text.

Final Answer:
FINAL_ANSWER_LATEX: [LaTeX expression here]
""",

        "general": base
    }

    return templates.get(topic, base) + "\nQuestion:\n" + question
