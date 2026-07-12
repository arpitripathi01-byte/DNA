const analyzeBtn = document.getElementById("analyzeBtn");

analyzeBtn.addEventListener("click", analyzeDNA);

function analyzeDNA(){

    let dna = document.getElementById("dnaInput").value;

    // Remove spaces and new lines
    dna = dna.replace(/\s+/g,"").toUpperCase();

    // Check if input is empty
    if(dna.length === 0){

        alert("Please enter a DNA sequence.");

        return;

    }

    // Validate DNA
    const valid = /^[ATGC]+$/;

    if(!valid.test(dna)){

        alert("Invalid DNA Sequence!\nUse only A, T, G and C.");

        return;

    }

    document.getElementById("results").style.display = "block";

    // DNA Length
    document.getElementById("length").textContent = dna.length + " bp";

    document.getElementById("valid").textContent = "✅ Valid";

    // Base Counts
    let a = 0;
    let t = 0;
    let g = 0;
    let c = 0;

    for(let base of dna){

        if(base==="A") a++;

        else if(base==="T") t++;

        else if(base==="G") g++;

        else if(base==="C") c++;

    }

    document.getElementById("aCount").textContent = a;
    document.getElementById("tCount").textContent = t;
    document.getElementById("gCount").textContent = g;
    document.getElementById("cCount").textContent = c;

    // GC Content
    let gc = ((g+c)/dna.length*100).toFixed(2);

    // AT Content
    let at = ((a+t)/dna.length*100).toFixed(2);

    document.getElementById("gc").textContent = gc + "%";

    document.getElementById("at").textContent = at + "%";

    // RNA Transcription
    let rna = dna.replace(/T/g,"U");

    document.getElementById("rna").textContent = rna;

    // Reverse Complement
    let reverse = "";

    for(let i=dna.length-1;i>=0;i--){

        switch(dna[i]){

            case "A":

                reverse += "T";

                break;

            case "T":

                reverse += "A";

                break;

            case "G":

                reverse += "C";

                break;

            case "C":

                reverse += "G";

                break;

        }

    }

    document.getElementById("reverse").textContent = reverse;

}