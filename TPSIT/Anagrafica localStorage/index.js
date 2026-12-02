function stampaDati() {
    let nome = document.getElementById("nome").value;
    let cognome = document.getElementById("cognome").value;
    let eta = document.getElementById("eta").value;
    let indirizzo = document.getElementById("indirizzo").value;
    let citta = document.getElementById("citta").value;
    let provincia = document.getElementById("prov").value;
    let commenti = document.getElementById("commenti").value;

    let sesso = "";
    let radios = document.getElementsByName("sesso");
    for (let i = 0; i < radios.length; i++) {
        if (radios[i].checked) { sesso = radios[i].value; }
    }

    let sport = "";
    let checkboxes = document.getElementsByName("sport");
    for (let i = 0; i < checkboxes.length; i++) {
        if (checkboxes[i].checked) { sport += checkboxes[i].value + " "; }
    }

    let nuovaRiga = "<tr>" +
        "<td>" + nome + "</td>" +
        "<td>" + cognome + "</td>" +
        "<td>" + eta + "</td>" +
        "<td>" + sesso + "</td>" +
        "<td>" + indirizzo + "</td>" +
        "<td>" + citta + "</td>" +
        "<td>" + provincia + "</td>" +
        "<td>" + sport.trim() + "</td>" +
        "<td>" + commenti + "</td>" +
        "</tr>";

    let righePrecedenti = localStorage.getItem("righeTabella") || "";
    localStorage.setItem("righeTabella", righePrecedenti + nuovaRiga);
}