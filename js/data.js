/* 由 tools/build.js 自动生成，请勿直接编辑；改题请改 tools/bank.source.js 后重新构建 */
window.OJ_DATA = {
  "meta": {
    "title": "初一信息科技 OJ",
    "subtitle": "16 周 · C++ 编程入门 · 课堂练习与阶段测评",
    "school": "重庆八中",
    "teacherPassword": "cqbz2026",
    "version": 1,
    "totalProblems": 70,
    "totalPoints": 900
  },
  "weeks": [
    {
      "id": 1,
      "title": "走进 C++",
      "topic": "第一个程序与输出",
      "knowledge": [
        "程序是一串按顺序执行的指令",
        "#include <iostream> 引入输入输出库",
        "main() 是程序入口，return 0 表示正常结束",
        "cout << 内容 << endl; 输出并换行",
        "每条语句以分号结尾"
      ],
      "problems": [
        {
          "id": "w1-1",
          "type": "choice",
          "title": "程序从哪里开始",
          "points": 10,
          "desc": "一个标准的 C++ 程序，总是从下面哪个函数开始执行？",
          "options": [
            "main()",
            "include()",
            "cout()",
            "start()"
          ]
        },
        {
          "id": "w1-2",
          "type": "judge",
          "title": "endl 的作用",
          "points": 10,
          "desc": "在 `cout << \"Hi\" << endl;` 中，endl 的作用是换一行。"
        },
        {
          "id": "w1-3",
          "type": "output",
          "title": "读程序：两行输出",
          "points": 10,
          "desc": "写出下面程序的运行结果（如果有两行，请分两行填写）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << \"Hello\" << endl;\n    cout << \"C++\";\n    return 0;\n}"
        },
        {
          "id": "w1-4",
          "type": "code",
          "title": "打印星号塔",
          "points": 20,
          "desc": "用 cout 输出下面这个 3 行的图案，每行结束都要换行。",
          "snippet": "*\n**\n***",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    // 在这里写 3 行输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": ""
            }
          ]
        }
      ]
    },
    {
      "id": 2,
      "title": "变量与输入输出",
      "topic": "int 变量、cin 与 cout",
      "knowledge": [
        "变量是存放数据的“盒子”，使用前要先声明类型",
        "int 存放整数，double 存放小数",
        "cin >> a 从键盘读入数据",
        "可以连续写 cin >> a >> b; 和 cout << a << b;"
      ],
      "problems": [
        {
          "id": "w2-1",
          "type": "choice",
          "title": "变量声明",
          "points": 10,
          "desc": "语句 `int a;` 的作用是？",
          "options": [
            "声明一个名为 a 的整型变量",
            "把 a 的值设为 0",
            "输出 a",
            "定义一个函数 a"
          ]
        },
        {
          "id": "w2-2",
          "type": "judge",
          "title": "连续输入",
          "points": 10,
          "desc": "`cin >> a >> b;` 可以一次读入两个整数，输入时用空格或换行隔开。"
        },
        {
          "id": "w2-3",
          "type": "output",
          "title": "读程序：表达式输出",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a = 3, b = 5;\n    cout << a + b << \" \" << a * b;\n    return 0;\n}"
        },
        {
          "id": "w2-4",
          "type": "code",
          "title": "两数之和",
          "points": 20,
          "desc": "输入两个整数 a、b（-1000 ≤ a,b ≤ 1000），输出它们的和。",
          "snippet": "输入：3 5\n输出：8",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int a, b;\n    cin >> a >> b;\n    // 输出 a+b\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3 5\n"
            },
            {
              "in": "0 0\n"
            },
            {
              "in": "-4 9\n"
            },
            {
              "in": "100 250\n"
            }
          ]
        }
      ]
    },
    {
      "id": 3,
      "title": "运算与表达式",
      "topic": "算术运算、整除与取余",
      "knowledge": [
        "+ - * / % 五种算术运算符",
        "两个整数相除是整除，会丢掉小数部分",
        "% 求余数，只能用于整数",
        "可以用 / 和 % 拆出一个数的各位数字"
      ],
      "problems": [
        {
          "id": "w3-1",
          "type": "choice",
          "title": "整除",
          "points": 10,
          "desc": "表达式 `17 / 5` 的值是多少？",
          "options": [
            "3",
            "3.4",
            "2",
            "4"
          ]
        },
        {
          "id": "w3-2",
          "type": "judge",
          "title": "取余运算符",
          "points": 10,
          "desc": "`%` 是求余数，只能用于整数，且除数不能为 0。"
        },
        {
          "id": "w3-3",
          "type": "output",
          "title": "读程序：三种除法",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    cout << 7 / 2 << \" \" << 7 % 2 << \" \" << 7.0 / 2;\n    return 0;\n}"
        },
        {
          "id": "w3-4",
          "type": "code",
          "title": "三位数逆序",
          "points": 20,
          "desc": "输入一个三位正整数 n，把它倒过来输出（按整数输出，前导 0 不保留）。例：123 → 321，120 → 21。",
          "snippet": "输入：123\n输出：321",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 提示：n%10 是个位，n/10%10 是十位，n/100 是百位\n\n    return 0;\n}",
          "tests": [
            {
              "in": "123\n"
            },
            {
              "in": "456\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "789\n"
            },
            {
              "in": "908\n"
            }
          ]
        }
      ]
    },
    {
      "id": 4,
      "title": "分支结构 if",
      "topic": "条件判断与 if / else",
      "knowledge": [
        "关系运算符：> < >= <= == !=",
        "判断相等用 ==，一个 = 是赋值",
        "if (条件) 语句; else 语句;",
        "多条语句要放在 { } 里"
      ],
      "problems": [
        {
          "id": "w4-1",
          "type": "choice",
          "title": "判断相等",
          "points": 10,
          "desc": "要判断变量 a 的值是否等于 5，正确的写法是？",
          "options": [
            "a == 5",
            "a = 5",
            "a := 5",
            "a <> 5"
          ]
        },
        {
          "id": "w4-2",
          "type": "judge",
          "title": "赋值与比较",
          "points": 10,
          "desc": "`if (a = 5)` 能够正确判断 a 是否等于 5。"
        },
        {
          "id": "w4-3",
          "type": "output",
          "title": "读程序：分支输出",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int n = 85;\n    if (n >= 60) cout << \"pass\";\n    else cout << \"fail\";\n    cout << \"!\";\n    return 0;\n}"
        },
        {
          "id": "w4-4",
          "type": "code",
          "title": "及格判断",
          "points": 20,
          "desc": "输入一个 0~100 的成绩 n，n ≥ 60 输出 `pass`，否则输出 `fail`。",
          "snippet": "输入：59\n输出：fail",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 用 if / else 判断\n\n    return 0;\n}",
          "tests": [
            {
              "in": "60\n"
            },
            {
              "in": "59\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "85\n"
            }
          ]
        }
      ]
    },
    {
      "id": 5,
      "title": "多分支与逻辑运算",
      "topic": "else if、&& || !",
      "knowledge": [
        "&& 并且、|| 或者、! 取反",
        "else if 可以串起多个条件",
        "闰年规则：能被 4 整除且不能被 100 整除，或能被 400 整除",
        "复杂条件建议加括号，别靠猜优先级"
      ],
      "problems": [
        {
          "id": "w5-1",
          "type": "choice",
          "title": "逻辑与",
          "points": 10,
          "desc": "表达式 `a > 0 && b > 0` 表示什么？",
          "options": [
            "a 和 b 都大于 0",
            "a 或 b 有一个大于 0",
            "a 大于 b",
            "a、b 都不大于 0"
          ]
        },
        {
          "id": "w5-2",
          "type": "judge",
          "title": "逻辑或",
          "points": 10,
          "desc": "`||` 表示「并且」，两边都必须成立。"
        },
        {
          "id": "w5-3",
          "type": "output",
          "title": "读程序：多分支",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int x = 7;\n    if (x % 2 == 0) cout << \"A\";\n    else if (x % 3 == 0) cout << \"B\";\n    else cout << \"C\";\n    return 0;\n}"
        },
        {
          "id": "w5-4",
          "type": "code",
          "title": "判断闰年",
          "points": 20,
          "desc": "输入年份 y，是闰年输出 `yes`，否则输出 `no`。规则：能被 4 整除且不能被 100 整除，或者能被 400 整除。",
          "snippet": "输入：2024\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int y;\n    cin >> y;\n    // 提示：(y%4==0 && y%100!=0) || y%400==0\n\n    return 0;\n}",
          "tests": [
            {
              "in": "2024\n"
            },
            {
              "in": "1900\n"
            },
            {
              "in": "2000\n"
            },
            {
              "in": "2023\n"
            },
            {
              "in": "2400\n"
            }
          ]
        }
      ]
    },
    {
      "id": 6,
      "title": "for 循环",
      "topic": "计数循环与累加",
      "knowledge": [
        "for (初始化; 条件; 更新) 循环体",
        "累加器要先清零：int s = 0;",
        "循环条件是「继续」的条件，不满足就退出",
        "常见写法 for (int i = 1; i <= n; i++)"
      ],
      "problems": [
        {
          "id": "w6-1",
          "type": "choice",
          "title": "循环次数",
          "points": 10,
          "desc": "`for (int i = 1; i <= 5; i++)` 的循环体一共执行几次？",
          "options": [
            "5 次",
            "4 次",
            "6 次",
            "无限次"
          ]
        },
        {
          "id": "w6-2",
          "type": "output",
          "title": "读程序：累加",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int s = 0;\n    for (int i = 1; i <= 4; i++) s += i;\n    cout << s;\n    return 0;\n}"
        },
        {
          "id": "w6-3",
          "type": "fill",
          "title": "补全循环条件",
          "points": 10,
          "desc": "下面程序想求 1+2+…+n 的和，请把 `___` 处补上（只填条件表达式）。",
          "snippet": "int n, s = 0;\ncin >> n;\nfor (int i = 1; ___; i++) s += i;\ncout << s;"
        },
        {
          "id": "w6-4",
          "type": "code",
          "title": "求 1 到 n 的和",
          "points": 20,
          "desc": "输入整数 n（0 ≤ n ≤ 10000），输出 1+2+…+n 的和。n 为 0 时输出 0。",
          "snippet": "输入：5\n输出：15",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    // 用 for 循环累加\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n"
            },
            {
              "in": "10\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "0\n"
            }
          ]
        }
      ]
    },
    {
      "id": 7,
      "title": "while 循环",
      "topic": "条件循环与数位分离",
      "knowledge": [
        "while (条件) 循环体：先判断再执行",
        "do...while 先执行一次再判断",
        "n % 10 取个位，n / 10 去掉个位",
        "循环里一定要有让条件变化的语句，否则死循环"
      ],
      "problems": [
        {
          "id": "w7-1",
          "type": "choice",
          "title": "do-while",
          "points": 10,
          "desc": "关于 do...while 循环，正确的说法是？",
          "options": [
            "循环体至少执行 1 次",
            "循环体可能一次都不执行",
            "不能用于整数",
            "必须配合数组使用"
          ]
        },
        {
          "id": "w7-2",
          "type": "output",
          "title": "读程序：数位和",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int n = 1234, s = 0;\n    while (n > 0) {\n        s += n % 10;\n        n /= 10;\n    }\n    cout << s;\n    return 0;\n}"
        },
        {
          "id": "w7-3",
          "type": "fill",
          "title": "补全 while 条件",
          "points": 10,
          "desc": "下面程序想倒着输出 n 的每一位数字，请补全 `___`。",
          "snippet": "int n;\ncin >> n;\nwhile (___) {\n    cout << n % 10;\n    n /= 10;\n}"
        },
        {
          "id": "w7-4",
          "type": "code",
          "title": "各位数字之和",
          "points": 20,
          "desc": "输入一个非负整数 n（0 ≤ n ≤ 10^9），输出它各位数字之和。n 为 0 时输出 0。",
          "snippet": "输入：1234\n输出：10",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    // 用 while 反复取个位\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "1234\n"
            },
            {
              "in": "9\n"
            },
            {
              "in": "1000\n"
            },
            {
              "in": "987\n"
            },
            {
              "in": "0\n"
            }
          ]
        }
      ]
    },
    {
      "id": 8,
      "title": "期中测评",
      "topic": "第 1–7 周综合（建议 40 分钟随堂完成）",
      "exam": true,
      "knowledge": [
        "变量、表达式、分支、循环四大结构",
        "读程序要一步步跟踪变量的值",
        "注意边界值：0、恰好及格、循环最后一次"
      ],
      "problems": [
        {
          "id": "w8-1",
          "type": "choice",
          "title": "变量声明",
          "points": 10,
          "desc": "下面哪一行是合法的 C++ 变量声明？",
          "options": [
            "int a = 5;",
            "int 5a;",
            "integer a;",
            "int a = ;"
          ]
        },
        {
          "id": "w8-2",
          "type": "judge",
          "title": "整除结果",
          "points": 10,
          "desc": "`cout << 5 / 2;` 会输出 2。"
        },
        {
          "id": "w8-3",
          "type": "output",
          "title": "读程序：筛选累加",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int n = 6, s = 0;\n    for (int i = 1; i <= n; i++) {\n        if (i % 2 == 0) s += i;\n    }\n    cout << s;\n    return 0;\n}"
        },
        {
          "id": "w8-4",
          "type": "fill",
          "title": "补全逻辑运算符",
          "points": 10,
          "desc": "判断「x 在 60 到 100 之间」，请把 `___` 补上（只填运算符）。",
          "snippet": "if (x >= 60 ___ x <= 100) cout << \"ok\";"
        },
        {
          "id": "w8-5",
          "type": "code",
          "title": "能被 3 整除的数之和",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 1000），输出 1~n 中所有能被 3 整除的整数之和。",
          "snippet": "输入：10\n输出：18   （3+6+9）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n\n    cout << s << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "3\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "12\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w8-6",
          "type": "code",
          "title": "统计偶数个数",
          "points": 20,
          "desc": "输入整数 n（0 ≤ n ≤ 10000），输出 1~n 中偶数的个数。",
          "snippet": "输入：10\n输出：5",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, cnt = 0;\n    cin >> n;\n\n    cout << cnt << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "100\n"
            },
            {
              "in": "0\n"
            }
          ]
        }
      ]
    },
    {
      "id": 9,
      "title": "循环嵌套",
      "topic": "二重循环与图形输出",
      "knowledge": [
        "外层循环控制「行」，内层循环控制「每行的内容」",
        "内层循环每轮都要重新从初始值开始",
        "换行 cout << endl; 要放在外层循环体内、内层循环之后",
        "总执行次数 = 外层次数 × 内层次数"
      ],
      "problems": [
        {
          "id": "w9-1",
          "type": "choice",
          "title": "内层执行次数",
          "points": 10,
          "desc": "`for(i=1;i<=3;i++) for(j=1;j<=2;j++)` 中，内层循环体一共执行几次？",
          "options": [
            "6 次",
            "3 次",
            "2 次",
            "5 次"
          ]
        },
        {
          "id": "w9-2",
          "type": "output",
          "title": "读程序：星号三角形",
          "points": 10,
          "desc": "写出程序的运行结果（共 3 行，请分 3 行填写）。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    for (int i = 1; i <= 3; i++) {\n        for (int j = 1; j <= i; j++) cout << \"*\";\n        cout << endl;\n    }\n    return 0;\n}"
        },
        {
          "id": "w9-3",
          "type": "fill",
          "title": "补全内层条件",
          "points": 10,
          "desc": "打印 n 行星号，第 i 行有 i 个，请补全 `___`。",
          "snippet": "for (int i = 1; i <= n; i++) {\n    for (int j = 1; ___; j++) cout << \"*\";\n    cout << endl;\n}"
        },
        {
          "id": "w9-4",
          "type": "code",
          "title": "打印 n 行星号",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 20），输出 n 行：第 i 行连续 i 个 `*`，每行末尾换行。",
          "snippet": "输入：3\n输出：\n*\n**\n***",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 外层控制行，内层控制每行几个星号\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n"
            },
            {
              "in": "5\n"
            },
            {
              "in": "1\n"
            }
          ]
        }
      ]
    },
    {
      "id": 10,
      "title": "数组基础",
      "topic": "一维数组与下标",
      "knowledge": [
        "int a[10]; 声明 10 个整数，下标是 0~9",
        "下标从 0 开始，a[10] 是越界",
        "可以声明时初始化：int a[3]={1,2,3};",
        "用循环配合下标遍历数组"
      ],
      "problems": [
        {
          "id": "w10-1",
          "type": "choice",
          "title": "合法下标",
          "points": 10,
          "desc": "`int a[10];` 中，合法的下标范围是？",
          "options": [
            "0 ~ 9",
            "1 ~ 10",
            "0 ~ 10",
            "1 ~ 9"
          ]
        },
        {
          "id": "w10-2",
          "type": "judge",
          "title": "数组越界",
          "points": 10,
          "desc": "`int a[5]; a[5] = 1;` 是合法的赋值。"
        },
        {
          "id": "w10-3",
          "type": "output",
          "title": "读程序：数组元素",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a[4] = {2, 4, 6, 8};\n    cout << a[0] + a[3];\n    return 0;\n}"
        },
        {
          "id": "w10-4",
          "type": "code",
          "title": "找最大值",
          "points": 20,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数，用数组存下后输出其中的最大值。",
          "snippet": "输入：5\n3 9 2 7 6\n输出：9",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 找出最大值并输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n3 9 2 7 6\n"
            },
            {
              "in": "3\n-1 -5 -3\n"
            },
            {
              "in": "1\n42\n"
            },
            {
              "in": "4\n0 0 0 0\n"
            }
          ]
        }
      ]
    },
    {
      "id": 11,
      "title": "数组应用",
      "topic": "遍历、求和与逆序",
      "knowledge": [
        "遍历套路：for (int i = 0; i < n; i++) ...",
        "倒序遍历：for (int i = n-1; i >= 0; i--)",
        "数组可以在循环中修改元素",
        "输出多个数时，空格可以放在每个数后面"
      ],
      "problems": [
        {
          "id": "w11-1",
          "type": "choice",
          "title": "部分初始化",
          "points": 10,
          "desc": "`int a[5] = {1, 2, 3};` 中 a[4] 的值是？",
          "options": [
            "0",
            "3",
            "随机值",
            "5"
          ]
        },
        {
          "id": "w11-2",
          "type": "output",
          "title": "读程序：修改数组",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int a[5] = {1, 2, 3, 4, 5};\n    for (int i = 0; i < 5; i++) a[i] *= 2;\n    cout << a[2] << \" \" << a[4];\n    return 0;\n}"
        },
        {
          "id": "w11-3",
          "type": "fill",
          "title": "补全遍历条件",
          "points": 10,
          "desc": "求数组前 n 个元素的和，请补全 `___`。",
          "snippet": "int s = 0;\nfor (int i = 0; ___; i++) s += a[i];"
        },
        {
          "id": "w11-4",
          "type": "code",
          "title": "逆序输出",
          "points": 20,
          "desc": "输入 n 和 n 个整数，按相反顺序输出这 n 个数，用空格分隔。",
          "snippet": "输入：5\n1 2 3 4 5\n输出：5 4 3 2 1",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, a[100];\n    cin >> n;\n    for (int i = 0; i < n; i++) cin >> a[i];\n    // 从后往前输出\n\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n1 2 3 4 5\n"
            },
            {
              "in": "3\n-1 0 7\n"
            },
            {
              "in": "1\n8\n"
            },
            {
              "in": "4\n9 8 7 6\n"
            }
          ]
        }
      ]
    },
    {
      "id": 12,
      "title": "字符与 ASCII",
      "topic": "char 类型与字符运算",
      "knowledge": [
        "字符用单引号，char c = 'A';",
        "字符在内存里其实是整数（ASCII 码）",
        "'A'+1 是 'B'，小写字母比大写字母大 32",
        "字符也能做加减和比较"
      ],
      "problems": [
        {
          "id": "w12-1",
          "type": "choice",
          "title": "字符运算",
          "points": 10,
          "desc": "已知 'A' 后面是 'B'，表达式 `'A' + 1` 作为字符输出时是？",
          "options": [
            "B",
            "A1",
            "65",
            "C"
          ]
        },
        {
          "id": "w12-2",
          "type": "judge",
          "title": "字符常量",
          "points": 10,
          "desc": "字符常量要用双引号，例如 \"A\"。"
        },
        {
          "id": "w12-3",
          "type": "output",
          "title": "读程序：大小写转换",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    char c = 'a';\n    c = c - 32;\n    cout << c;\n    return 0;\n}"
        },
        {
          "id": "w12-4",
          "type": "code",
          "title": "大写转小写",
          "points": 20,
          "desc": "输入一个大写字母，输出它对应的小写字母。",
          "snippet": "输入：M\n输出：m",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    char c;\n    cin >> c;\n    // 小写字母的 ASCII 码比大写字母大 32\n\n    return 0;\n}",
          "tests": [
            {
              "in": "A\n"
            },
            {
              "in": "Z\n"
            },
            {
              "in": "M\n"
            },
            {
              "in": "Q\n"
            }
          ]
        }
      ]
    },
    {
      "id": 13,
      "title": "函数基础",
      "topic": "定义函数与返回值",
      "knowledge": [
        "函数把一段常用逻辑打包：返回类型 名字(参数){ ... return 值; }",
        "main 也是一个函数",
        "调用时写 名字(实参)，返回值可以参与运算或输出",
        "函数让主程序更清晰，也方便重复调用"
      ],
      "problems": [
        {
          "id": "w13-1",
          "type": "choice",
          "title": "返回值类型",
          "points": 10,
          "desc": "`int add(int a, int b)` 中，最前面的 int 表示什么？",
          "options": [
            "函数返回值的类型",
            "第一个参数的类型",
            "参数的个数",
            "函数的编号"
          ]
        },
        {
          "id": "w13-2",
          "type": "output",
          "title": "读程序：函数调用",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint f(int x){ return x * x; }\nint main(){\n    cout << f(3) + f(4);\n    return 0;\n}"
        },
        {
          "id": "w13-3",
          "type": "fill",
          "title": "补全 return",
          "points": 10,
          "desc": "函数返回两数中较大的那个，请补全 `___`（只填关键字）。",
          "snippet": "int max2(int a, int b){\n    if (a > b) ___ a;\n    else return b;\n}"
        },
        {
          "id": "w13-4",
          "type": "code",
          "title": "判断素数",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 10000），是素数输出 `yes`，否则输出 `no`。要求写一个函数 `int isPrime(int n)`，是素数返回 1，否则返回 0。",
          "snippet": "输入：7\n输出：yes",
          "starter": "#include <iostream>\nusing namespace std;\nint isPrime(int n){\n    // 是素数返回 1，否则返回 0\n\n}\nint main(){\n    int n;\n    cin >> n;\n    if (isPrime(n) == 1) cout << \"yes\" << endl;\n    else cout << \"no\" << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "7\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "9\n"
            },
            {
              "in": "17\n"
            },
            {
              "in": "100\n"
            }
          ]
        }
      ]
    },
    {
      "id": 14,
      "title": "递归初步",
      "topic": "函数调用自己",
      "knowledge": [
        "递归 = 函数内部调用自己",
        "必须有递归出口（终止条件），否则无限递归",
        "把大问题变成「规模更小的同类问题」",
        "阶乘：n! = n × (n-1)!，且 1! = 1"
      ],
      "problems": [
        {
          "id": "w14-1",
          "type": "choice",
          "title": "递归的必要条件",
          "points": 10,
          "desc": "一个正确的递归函数，最必须要有的是？",
          "options": [
            "递归终止条件",
            "数组",
            "while 循环",
            "全局变量"
          ]
        },
        {
          "id": "w14-2",
          "type": "output",
          "title": "读程序：递归阶乘",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint f(int n){ if (n <= 1) return 1; return n * f(n - 1); }\nint main(){\n    cout << f(4);\n    return 0;\n}"
        },
        {
          "id": "w14-3",
          "type": "fill",
          "title": "补全递归式",
          "points": 10,
          "desc": "补全阶乘函数的递归部分 `___`。",
          "snippet": "int f(int n){\n    if (n <= 1) return 1;\n    return ___;\n}"
        },
        {
          "id": "w14-4",
          "type": "code",
          "title": "递归求阶乘",
          "points": 20,
          "desc": "输入整数 n（0 ≤ n ≤ 10），用递归函数输出 n!。规定 0! = 1。",
          "snippet": "输入：5\n输出：120",
          "starter": "#include <iostream>\nusing namespace std;\nint fact(int n){\n    // 写递归：注意 0! = 1\n\n}\nint main(){\n    int n;\n    cin >> n;\n    cout << fact(n) << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "5\n"
            },
            {
              "in": "0\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "6\n"
            },
            {
              "in": "10\n"
            }
          ]
        }
      ]
    },
    {
      "id": 15,
      "title": "枚举与综合",
      "topic": "用循环逐一尝试",
      "knowledge": [
        "枚举：把所有可能的情况一个一个试过去",
        "配合 if 判断哪些符合要求",
        "数位分离 + 枚举可以统计含某个数字的数",
        "鸡兔同笼：枚举鸡的只数，兔子 = 总头数 − 鸡"
      ],
      "problems": [
        {
          "id": "w15-1",
          "type": "choice",
          "title": "枚举思想",
          "points": 10,
          "desc": "「枚举法」的核心是？",
          "options": [
            "把所有可能的情况逐一列举并检验",
            "直接猜一个答案",
            "必须用递归",
            "只能处理数组"
          ]
        },
        {
          "id": "w15-2",
          "type": "output",
          "title": "读程序：计数",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint main(){\n    int cnt = 0;\n    for (int i = 1; i <= 20; i++) if (i % 7 == 0) cnt++;\n    cout << cnt;\n    return 0;\n}"
        },
        {
          "id": "w15-3",
          "type": "code",
          "title": "含数字 7 的数",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 1000），统计 1~n 中「十进制表示里含有数字 7」的整数个数。",
          "snippet": "输入：20\n输出：2   （7 和 17）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, cnt = 0;\n    cin >> n;\n    // 提示：写一个函数，用 while 拆开每一位判断有没有 7\n\n    cout << cnt << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "20\n"
            },
            {
              "in": "7\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "77\n"
            },
            {
              "in": "100\n"
            }
          ]
        },
        {
          "id": "w15-4",
          "type": "code",
          "title": "鸡兔同笼",
          "points": 20,
          "desc": "输入总头数 h 和总脚数 f，输出鸡的只数和兔的只数（空格分隔）。若无解输出 `no`。鸡 2 只脚，兔 4 只脚。",
          "snippet": "输入：35 94\n输出：23 12",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int h, f;\n    cin >> h >> f;\n    // 枚举鸡的只数 c，兔子就是 h-c\n\n    return 0;\n}",
          "tests": [
            {
              "in": "35 94\n"
            },
            {
              "in": "10 30\n"
            },
            {
              "in": "10 20\n"
            },
            {
              "in": "5 14\n"
            },
            {
              "in": "3 20\n"
            }
          ]
        }
      ]
    },
    {
      "id": 16,
      "title": "期末测评",
      "topic": "第 1–15 周综合（建议 40 分钟随堂完成）",
      "exam": true,
      "knowledge": [
        "变量、表达式、分支、循环、数组、函数、递归",
        "先读懂题意再动手，注意输出格式（大小写、空格、换行）",
        "边界值要专门验算：0、1、n 本身、无解的情况"
      ],
      "problems": [
        {
          "id": "w16-1",
          "type": "choice",
          "title": "循环结构",
          "points": 10,
          "desc": "关于 for 循环，说法正确的是？",
          "options": [
            "for 的三个部分用分号隔开",
            "for 循环一定会至少执行一次",
            "for 里不能有 if",
            "循环变量必须是 double"
          ]
        },
        {
          "id": "w16-2",
          "type": "judge",
          "title": "数组下标",
          "points": 10,
          "desc": "C++ 中一维数组的下标从 0 开始。"
        },
        {
          "id": "w16-3",
          "type": "choice",
          "title": "函数返回值",
          "points": 10,
          "desc": "执行到 `return` 语句时，函数会怎样？",
          "options": [
            "立即结束并把值返回给调用处",
            "继续往下执行",
            "重新从函数开头执行",
            "结束整个程序"
          ]
        },
        {
          "id": "w16-4",
          "type": "output",
          "title": "读程序：综合",
          "points": 10,
          "desc": "写出程序的运行结果。",
          "snippet": "#include <iostream>\nusing namespace std;\nint g(int x){ return x % 2 == 0 ? x / 2 : x * 3 + 1; }\nint main(){\n    int n = 5, cnt = 0;\n    while (n != 1) { n = g(n); cnt++; }\n    cout << cnt;\n    return 0;\n}"
        },
        {
          "id": "w16-5",
          "type": "fill",
          "title": "补全累加",
          "points": 10,
          "desc": "求 1~n 中所有奇数的和，请补全 `___`（只填条件）。",
          "snippet": "int s = 0;\nfor (int i = 1; i <= n; i++) {\n    if (___) s += i;\n}"
        },
        {
          "id": "w16-6",
          "type": "code",
          "title": "求平均分",
          "points": 20,
          "desc": "输入 n（1 ≤ n ≤ 100）和 n 个整数，输出它们的平均数，保留 2 位小数。提示：用 `cout << fixed << setprecision(2) << ...;` 并 `#include <iomanip>`。",
          "snippet": "输入：3\n1 2 3\n输出：2.00",
          "starter": "#include <iostream>\n#include <iomanip>\nusing namespace std;\nint main(){\n    int n, s = 0;\n    cin >> n;\n    for (int i = 0; i < n; i++) { int x; cin >> x; s += x; }\n    // 注意：s 是 int，要先变成小数再除\n\n    return 0;\n}",
          "tests": [
            {
              "in": "3\n1 2 3\n"
            },
            {
              "in": "4\n1 2 3 4\n"
            },
            {
              "in": "2\n5 6\n"
            },
            {
              "in": "3\n1 2 4\n"
            }
          ]
        },
        {
          "id": "w16-7",
          "type": "code",
          "title": "斐波那契数列",
          "points": 20,
          "desc": "斐波那契数列 F1=1, F2=1, Fn=F(n-1)+F(n-2)。输入 n（1 ≤ n ≤ 30），输出 Fn。",
          "snippet": "输入：6\n输出：8",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n;\n    cin >> n;\n    // 用循环从第 3 项推到第 n 项\n\n    return 0;\n}",
          "tests": [
            {
              "in": "1\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "6\n"
            },
            {
              "in": "10\n"
            },
            {
              "in": "20\n"
            }
          ]
        },
        {
          "id": "w16-8",
          "type": "code",
          "title": "统计素数个数",
          "points": 20,
          "desc": "输入整数 n（1 ≤ n ≤ 1000），输出 1~n 中素数的个数。素数指大于 1 且只有 1 和自身两个因数的整数。",
          "snippet": "输入：10\n输出：4   （2, 3, 5, 7）",
          "starter": "#include <iostream>\nusing namespace std;\nint main(){\n    int n, cnt = 0;\n    cin >> n;\n    // 枚举 2~n，逐个判断是不是素数\n\n    cout << cnt << endl;\n    return 0;\n}",
          "tests": [
            {
              "in": "10\n"
            },
            {
              "in": "2\n"
            },
            {
              "in": "1\n"
            },
            {
              "in": "20\n"
            },
            {
              "in": "100\n"
            }
          ]
        }
      ]
    }
  ]
};
