var btn = document.getElementById("btn") as HTMLElement;
btn.onclick = function(){

  var temp: number = parseFloat((document.getElementById("input_t") as HTMLInputElement).value);
  var humi: number = parseFloat((document.getElementById("input_h") as HTMLInputElement).value);

  var res_1:number = 0;
  var res_2:number = 0;
  var res_3:number = 0;
  var res_4:number = 0;
  var res_5:number = 0;
  var res_6:number = 0;
  var res_7:number = 0;
  var res_8:number = 0;
  var res_9:number = 0;
  var res_10:number = 0;
  var res_11:number = 0;
  var res_12:number = 0;
  var res_13:number = 0;
  var res_ent:number = 0;

/* test用 
  temp = 1.2;
  humi = 55;
*/

  res_1 = 237.3 + temp;
  res_2 = 7.5 * temp;
  res_3 = res_2 / res_1;
  res_4 = Math.pow(10.0, res_3);
  res_5 = res_4 * 6.11;
  res_6 = res_5 * (humi * 0.01);
  res_7 = 1013.25 / res_6;
  res_8 = res_7 - 1.0;
  res_9 = 0.00189 * temp;
  res_10 = res_9 + 2.5;
  res_11 = 622.0 * res_10;
  res_12 = res_11 / res_8;
  res_13 = 1.01 * temp;

  res_ent = res_12 + res_13;

/*console.log("温度:" + temp + "湿度:" + humi + "エンタルピー:" + res_ent);  test用*/
  (document.getElementById('display') as HTMLElement).innerText = res_ent.toFixed(2);
};  
