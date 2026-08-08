const btn = document.getElementById("askBtn");

btn.addEventListener("click", async () => {

    const prompt = document.getElementById("prompt").value;

    const responseBox = document.getElementById("response");

    if (prompt.trim() === "") {
        responseBox.innerHTML = "Please enter a question.";
        return;
    }

    responseBox.innerHTML = "🤖 Thinking...";

    try {

        const response = await fetch("/ask", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                prompt: prompt
            })

        });

        const data = await response.json();

        responseBox.innerHTML = data.answer;

    } catch (error) {

        responseBox.innerHTML = "❌ Something went wrong.";

        console.error(error);

    }

});
