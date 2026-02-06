import { Gomb } from "./functions";

const input1 = document.createElement('input');
document.body.appendChild(input1);
const input2 = document.createElement('input');
document.body.appendChild(input2);
const div = document.createElement('div');
document.body.appendChild(div);

const gomb1 = new Gomb(input1, input2, "*");
document.body.appendChild(gomb1);
const gomb2 = new Gomb(input1, input2, "-");
document.body.appendChild(gomb2);
const gomb3 = new Gomb(input1, input2, "+");
document.body.appendChild(gomb3);