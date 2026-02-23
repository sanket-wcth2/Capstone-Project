async function solveMath() {
    const question = document.getElementById("question").value;
    const output = document.getElementById("output");

    if (!question.trim()) {
        output.innerHTML = "<span class='error'>Please enter a question.</span>";
        return;
    }

    output.innerHTML = "Solving...";

    try {
        const response = await fetch("http://127.0.0.1:5000/solve", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ question })
        });

        const data = await response.json();
        let text = data.solution || "No solution returned.";

        let steps = text;
        let finalLatex = "";

        if (text.includes("FINAL_ANSWER_LATEX:")) {
            const parts = text.split("FINAL_ANSWER_LATEX:");
            steps = parts[0].trim();
            finalLatex = parts[1].trim();
        }

        // Convert line breaks only
        steps = steps.replace(/\n/g, "<br>");

        let html = `<div class="solution-card">`;
        html += `<div class="solution-steps">${steps}</div>`;

        if (finalLatex) {
            html += `
                <hr>
                <div class="solution-final">
                    <strong>Final Answer:</strong><br>
                    \\(${finalLatex}\\)
                </div>
            `;
        }

        html += `</div>`;

        output.innerHTML = html;

        if (window.MathJax) MathJax.typesetPromise();

    } catch (err) {
        output.innerHTML = "<span class='error'>Server error. Try again.</span>";
        console.error(err);
    }
}