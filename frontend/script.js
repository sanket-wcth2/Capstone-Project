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

        if (text.includes("FINAL_ANSWER_LATEX:")) {
            const parts = text.split("FINAL_ANSWER_LATEX:");

            output.innerHTML =
                parts[0].replace(/\n/g, "<br>") +
                "<br><br><strong>Final Answer:</strong><br>" +
                "\\(" + parts[1].trim() + "\\)";
        } else {
            output.innerHTML = text.replace(/\n/g, "<br>");
        }

        if (window.MathJax) MathJax.typesetPromise();

    } catch (err) {
        output.innerHTML = "<span class='error'>Server error. Try again.</span>";
        console.error(err);
    }
}

async function solveImage() {
    const imageInput = document.getElementById("imageInput");
    const output = document.getElementById("output");

    if (!imageInput.files.length) {
        output.innerHTML = "<span class='error'>Please select an image.</span>";
        return;
    }

    const formData = new FormData();
    formData.append("image", imageInput.files[0]);

    output.innerHTML = "Reading image and solving...";

    try {
        const response = await fetch("http://127.0.0.1:5000/solve-image", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.error) {
            output.innerHTML = `<span class="error">${data.error}</span>`;
            return;
        }

        let html = `
            <strong>Detected Question:</strong><br>
            ${data.extracted_question}<br><br>
        `;

        let text = data.solution || "No solution returned.";

        if (text.includes("FINAL_ANSWER_LATEX:")) {
            const parts = text.split("FINAL_ANSWER_LATEX:");
            html +=
                parts[0].replace(/\n/g, "<br>") +
                "<br><br><strong>Final Answer:</strong><br>" +
                "\\(" + parts[1].trim() + "\\)";
        } else {
            html += text.replace(/\n/g, "<br>");
        }

        output.innerHTML = html;

        if (window.MathJax) MathJax.typesetPromise();

    } catch (err) {
        output.innerHTML = "<span class='error'>Image solving failed.</span>";
        console.error(err);
    }
}
