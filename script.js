
const translateBtn = document.getElementById("translate");

translateBtn.addEventListener("click", async () => {

    const text = document.getElementById("inputText").value;
    const source = document.getElementById("source").value;
    const target = document.getElementById("target").value;
    const output = document.getElementById("outputText");
    const status = document.getElementById("status");

    if (!text.trim()) {
        status.innerText = "Please enter some text!";
        return;
    }

    if (source === target) {
        status.innerText = "Select two different languages.";
        return;
    }

    status.innerText = "Translating...";
    translateBtn.disabled = true;

    try {
        const url =
        "https://api.mymemory.translated.net/get?q=" +
        encodeURIComponent(text) +
        "&langpair=" + source + "|" + target;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok || data.responseStatus !== 200) {
            throw new Error("Translation service unavailable");
        }

        output.value = data.responseData.translatedText;
        status.innerText = "Translation completed!";

    } catch (error) {
        status.innerText = "Translation failed. Please try again.";
    } finally {
        translateBtn.disabled = false;
    }
});

document.getElementById("copy").addEventListener("click", async () => {
    const output = document.getElementById("outputText");

    if (!output.value) return;

    try {
        await navigator.clipboard.writeText(output.value);
        document.getElementById("status").innerText =
            "Copied successfully!";
    } catch {
        document.getElementById("status").innerText =
            "Copy unavailable. Please copy manually.";
    }
});

document.getElementById("swap").addEventListener("click", () => {
    const source = document.getElementById("source");
    const target = document.getElementById("target");

    const temp = source.value;
    source.value = target.value;
    target.value = temp;

    const input = document.getElementById("inputText");
    const output = document.getElementById("outputText");

    const oldInput = input.value;
    input.value = output.value;
    output.value = oldInput;
});
