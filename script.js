let currentLanguage = "English";

// ---------------- LANGUAGE CHANGE ----------------
function changeLanguage(language) {
    currentLanguage = language;

    fetch("/get_translation", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ language: language })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("selectLanguageText").innerText = data.select_language;
        document.getElementById("uploadText").innerText = data.upload;
        document.getElementById("analyzeBtn").innerText = data.analyze;
    })
    .catch(error => {
        console.error("Translation error:", error);
    });
}


// ---------------- ANALYZE REPORT ----------------
function analyzeReport() {

    const fileInput = document.getElementById("pdfUpload");

    if (!fileInput.files.length) {
        alert("Please upload a PDF file first.");
        return;
    }

    const formData = new FormData();
    formData.append("file", fileInput.files[0]);
    formData.append("language", currentLanguage);

    fetch("/analyze", {
        method: "POST",
        body: formData
    })
    .then(res => res.json())
    .then(data => {

        let output = `
            <h3 style="margin-top:20px;">${data.summary}</h3>
        `;

        // Loop through medical test results
        data.results.forEach(item => {

            let color = "green";

            if (item.status === "High") color = "red";
            if (item.status === "Low") color = "orange";

            output += `
                <div style="background:#f0f8ff; padding:15px; margin:15px 0; border-radius:10px;">
                    <p><strong>Test:</strong> ${item.name}</p>
                    <p><strong>Patient Value:</strong> ${item.value}</p>
                    <p><strong>Benchmark Range:</strong> ${item.range}</p>
                    <p><strong>Status:</strong> 
                        <span style="color:${color}; font-weight:bold;">
                            ${item.status}
                        </span>
                    </p>
                </div>
            `;
        });

        // Show detected conditions
        if (data.conditions.length > 0) {

            output += `<h3>Detected Health Conditions:</h3><ul>`;

            data.conditions.forEach(condition => {
                output += `<li>${condition}</li>`;
            });

            output += `</ul>`;

            // Advice button
            output += `
                <button 
                    style="margin-top:15px; padding:10px 20px; background:pink; border:none; border-radius:8px; cursor:pointer;"
                    onclick="getAdviceMultiple()">
                    Get Health Advice
                </button>
            `;
        }

        document.getElementById("result").innerHTML = output;
    })
    .catch(error => {
        console.error("Analysis error:", error);
    });
}


// ---------------- GET ADVICE FOR MULTIPLE CONDITIONS ----------------
function getAdviceMultiple() {

    fetch("/advice_all", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        }
    })
    .then(res => res.json())
    .then(data => {

        let advice = `<div style="background:#e6f7ff; padding:20px; border-radius:10px; margin-top:20px;">`;

        advice += `<h3>Do's</h3><ul>`;
        data.do.forEach(item => {
            advice += `<li>${item}</li>`;
        });
        advice += `</ul>`;

        advice += `<h3>Don'ts</h3><ul>`;
        data.dont.forEach(item => {
            advice += `<li>${item}</li>`;
        });
        advice += `</ul></div>`;

        document.getElementById("result").innerHTML += advice;
    })
    .catch(error => {
        console.error("Advice error:", error);
    });
}