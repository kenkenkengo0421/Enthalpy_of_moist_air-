![](https://visitor-badge.laobi.icu/badge?page_id=kenkenkengo0421/Enthalpy_of_moist_air/edit/main/README.md)

# [湿り空気のエンタルピー(MoistAirEnthalpy)]()


## [演算ツールURL](https://kenkenkengo0421.github.io/Enthalpy_of_moist_air/)

# 式(Tetens（テーテンス / テンテス）の式)

t = 乾球温度<br>
RH = 相対湿度<br>
h = エンタルピー

h=1.01t+622(2.5+0.00189t)/(1013.25/(6.11*(RH*0.01)*10^(7.5t/(237.3+t)))-1)

1結果 := 237.3 + 温度<br>
2結果 := 7.5 * 温度<br>
3結果 := 2結果 / 1結果<br>
4結果 := EXPT (10.0 , 3結果)<br>
5結果 := 4結果 * 6.11<br>
6結果 := 5結果 * (湿度 * 0.01)<br>
7結果 := 1013.25 / 6結果<br>
8結果 := 7結果 - 1.0<br>
9結果 := 0.00189 * 温度<br>
10結果 := 9結果 + 2.5<br>
11結果 := 622.0 * 10結果<br>
12結果 := 11結果 / 8結果<br>
13結果 := 1.01 * 温度<br>

値 Kj/Kg := 12結果 + 13結果<br>
