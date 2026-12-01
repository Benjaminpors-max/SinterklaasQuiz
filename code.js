function startQuiz() {
  document.getElementById("startScherm").style.display = "none";
  document.getElementById("Vraag_1_Scherm").style.display = "block";
}
document.getElementById("mijnKnop").addEventListener("click", startQuiz);

function correctAnwser() {
  document.getElementById("Vraag_1_Scherm").style.display = "none";
  document.getElementById("goedScherm").style.display = "block";
}
document.getElementById("Vraag_1_C").addEventListener("click", correctAnwser);

function wrongAnwser() {
  document.getElementById("Vraag_1_Scherm").style.display = "none";
  document.getElementById("foutScherm").style.display = "block";
}
document.getElementById("Vraag_1_A").addEventListener("click", wrongAnwser);
document.getElementById("Vraag_1_B").addEventListener("click", wrongAnwser);

function retry_1() {
  document.getElementById("foutScherm").style.display = "none";
  document.getElementById("Vraag_1_Scherm").style.display = "block";
}
document.getElementById("Fout_1").addEventListener("click", retry_1);

function next_1() {
  document.getElementById("goedScherm").style.display = "none";
  document.getElementById("Vraag_2_Scherm").style.display = "block";
}
document.getElementById("Goed_1").addEventListener("click", next_1);

function wrongAnwser_2() {
  document.getElementById("Vraag_2_Scherm").style.display = "none";
  document.getElementById("foutScherm_2").style.display = "block";
}
document.getElementById("Vraag_2_A").addEventListener("click", wrongAnwser_2);
document.getElementById("Vraag_2_C").addEventListener("click", wrongAnwser_2);

function correctAnwser_2() {
  document.getElementById("Vraag_2_Scherm").style.display = "none";
  document.getElementById("goedScherm_2").style.display = "block";
}
document.getElementById("Vraag_2_B").addEventListener("click", correctAnwser_2);

function retry_2() {
  document.getElementById("foutScherm_2").style.display = "none";
  document.getElementById("Vraag_2_Scherm").style.display = "block";
}
document.getElementById("Fout_2").addEventListener("click", retry_2);

function next_2() {
  document.getElementById("goedScherm_2").style.display = "none";
  document.getElementById("Vraag_3_Scherm").style.display = "block";
}
document.getElementById("Goed_2").addEventListener("click", next_2);

function wrongAnwser_3() {
  document.getElementById("Vraag_3_Scherm").style.display = "none";
  document.getElementById("foutScherm_3").style.display = "block";
}
document.getElementById("Vraag_3_B").addEventListener("click", wrongAnwser_3);
document.getElementById("Vraag_3_C").addEventListener("click", wrongAnwser_3);

function correctAnwser_3() {
  document.getElementById("Vraag_3_Scherm").style.display = "none";
  document.getElementById("goedScherm_3").style.display = "block";
}
document.getElementById("Vraag_3_A").addEventListener("click", correctAnwser_3);

function retry_3() {
  document.getElementById("foutScherm_3").style.display = "none";
  document.getElementById("Vraag_3_Scherm").style.display = "block";
}
document.getElementById("Fout_3").addEventListener("click", retry_3);

function next_3() {
  document.getElementById("goedScherm_3").style.display = "none";
  document.getElementById("Vraag_4_Scherm").style.display = "block";
}
document.getElementById("Goed_3").addEventListener("click", next_3);

function wrongAnwser_4() {
  document.getElementById("Vraag_4_Scherm").style.display = "none";
  document.getElementById("foutScherm_4").style.display = "block";
}
document.getElementById("Vraag_4_B").addEventListener("click", wrongAnwser_4);
document.getElementById("Vraag_4_A").addEventListener("click", wrongAnwser_4);

function correctAnwser_4() {
  document.getElementById("Vraag_4_Scherm").style.display = "none";
  document.getElementById("goedScherm_4").style.display = "block";
}
document.getElementById("Vraag_4_C").addEventListener("click", correctAnwser_4);

function retry_4() {
  document.getElementById("foutScherm_4").style.display = "none";
  document.getElementById("Vraag_4_Scherm").style.display = "block";
}
document.getElementById("Fout_4").addEventListener("click", retry_4);

function next_4() {
  document.getElementById("goedScherm_4").style.display = "none";
  document.getElementById("Vraag_5_Scherm").style.display = "block";
}
document.getElementById("Goed_4").addEventListener("click", next_4);
