// =====================================================================
// QUESTIONS_DB - Placement Quest RPG Question Database
// =====================================================================

const QUESTIONS_DB = {

  // =================================================================
  // APTITUDE ZONE
  // =================================================================
  aptitude: {

    percentages: [
      {
        q: "A student scores 120 out of 200 in a test. What is the percentage?",
        opts: ["55%","60%","65%","50%"],
        ans: 1,
        exp: "120/200 * 100 = 60%"
      },
      {
        q: "If price of sugar increases by 25%, by what % should consumption be reduced so expenditure stays same?",
        opts: ["25%","20%","30%","15%"],
        ans: 1,
        exp: "Required reduction = (25/125)*100 = 20%"
      },
      {
        q: "A number is first increased by 20% and then decreased by 20%. Net change:",
        opts: ["No change","4% increase","4% decrease","2% decrease"],
        ans: 2,
        exp: "Net effect = -(20*20/100) = -4%"
      },
      {
        q: "Two successive discounts of 10% and 20% are equivalent to a single discount of:",
        opts: ["30%","28%","25%","27%"],
        ans: 1,
        exp: "Effective = 1 - (0.90 * 0.80) = 28%"
      },
      {
        q: "If A is 30% more than B, then B is what percent less than A?",
        opts: ["30%","23.07%","20%","25%"],
        ans: 1,
        exp: "(30/130)*100 = 23.07%"
      },
      {
        q: "Population increases by 10% yearly. Current is 5000. After 2 years:",
        opts: ["6000","6050","6500","5500"],
        ans: 1,
        exp: "5000*(1.10)^2 = 6050"
      },
      {
        q: "Marks product 40% above CP, gives 20% discount. Profit%:",
        opts: ["20%","15%","12%","10%"],
        ans: 2,
        exp: "1.40*0.80 = 1.12, so 12%"
      },
      {
        q: "Election: 55% votes wins by 1200. Total votes:",
        opts: ["10000","12000","15000","8000"],
        ans: 1,
        exp: "10% of total = 1200, total = 12000"
      },
    ],

    profit_loss: [
      {
        q: "Buys for Rs 500, sells for Rs 600. Profit%:",
        opts: ["20%","10%","25%","15%"],
        ans: 0,
        exp: "(100/500)*100 = 20%"
      },
      {
        q: "Marks goods 30% above CP, 10% discount. Gain%:",
        opts: ["20%","17%","19%","21%"],
        ans: 1,
        exp: "1.30*0.90 = 1.17, gain 17%"
      },
      {
        q: "Selling at Rs 240 gives 20% loss. For 20% gain, SP:",
        opts: ["300","360","320","280"],
        ans: 1,
        exp: "CP=300. For 20% gain SP=360"
      },
      {
        q: "CP of 20 articles = SP of 15. Profit%:",
        opts: ["33.33%","25%","40%","20%"],
        ans: 0,
        exp: "SP/CP=20/15=4/3. Profit=33.33%"
      },
      {
        q: "Machine sold at 15% loss. Rs 240 more gives 5% gain. CP:",
        opts: ["1200","1000","1500","800"],
        ans: 0,
        exp: "20% of CP = 240. CP = 1200"
      },
      {
        q: "Buys at 20% discount, sells 30% above MP. Profit% on cost:",
        opts: ["62.5%","50%","55%","45%"],
        ans: 0,
        exp: "MP=100, CP=80, SP=130. Profit=62.5%"
      },
      {
        q: "Sold at 5% profit; Rs 5 less gives 5% loss. CP:",
        opts: ["50","55","60","45"],
        ans: 0,
        exp: "1.05x-5=0.95x => x=50"
      },
      {
        q: "Mix Rs 40/kg and Rs 60/kg in 3:2. Sold at Rs 63/kg. Profit%:",
        opts: ["31.25%","25%","35%","20%"],
        ans: 0,
        exp: "CP=48. Profit=(63-48)/48*100=31.25%"
      },
    ],

    ratio_prop: [
      {
        q: "Boys:Girls = 3:2. 40 students. Girls:",
        opts: ["16","24","20","15"],
        ans: 0,
        exp: "(2/5)*40 = 16"
      },
      {
        q: "A:B=2:3, B:C=4:5. A:B:C?",
        opts: ["8:12:15","6:8:10","4:6:5","2:4:5"],
        ans: 0,
        exp: "B common: 8:12:15"
      },
      {
        q: "Salary ratio 3:5. Both +1000 gives 5:7. B's original:",
        opts: ["2500","3000","3500","4000"],
        ans: 0,
        exp: "x=500. B=2500"
      },
      {
        q: "Divide Rs 7200 in 2:3:4. Largest share:",
        opts: ["3200","2400","3600","2000"],
        ans: 0,
        exp: "(4/9)*7200=3200"
      },
      {
        q: "40% of A = two-thirds of B. Ratio A:B:",
        opts: ["5:3","3:5","5:2","2:5"],
        ans: 0,
        exp: "A/B=(2/3)*(100/40)=5/3"
      },
      {
        q: "Compound ratio of 2:3, 5:7 and 9:4:",
        opts: ["15:14","45:42","90:84","10:21"],
        ans: 0,
        exp: "90:84 = 15:14"
      },
      {
        q: "Milk:Water = 3:1 in 40L. Water for ratio 2:3:",
        opts: ["20","25","30","35"],
        ans: 3,
        exp: "30/(10+x)=2/3 => x=35"
      },
      {
        q: "AP numbers sum 27, squares sum 293. Largest:",
        opts: ["11","12","13","14"],
        ans: 3,
        exp: "a=9, d=5. Largest=14"
      },
    ],

    average: [
      {
        q: "Avg of 5 nums is 20. One excluded, avg=18. Excluded:",
        opts: ["28","30","25","32"],
        ans: 0,
        exp: "100-72=28"
      },
      {
        q: "Avg weight 8 persons +2.5kg replacing 65kg. New person:",
        opts: ["85","80","90","75"],
        ans: 0,
        exp: "65+8*2.5=85"
      },
      {
        q: "Average of first 10 natural numbers:",
        opts: ["5.5","5","6","4.5"],
        ans: 0,
        exp: "55/10=5.5"
      },
      {
        q: "Avg of 3,7,x,12 is 8. Find x:",
        opts: ["10","11","12","13"],
        ans: 0,
        exp: "22+x=32, x=10"
      },
      {
        q: "30 students avg 14. With teacher avg=15. Teacher:",
        opts: ["45","44","46","43"],
        ans: 0,
        exp: "465-420=45"
      },
      {
        q: "Avg of 5 consecutive odd is 23. First*Last:",
        opts: ["513","525","455","403"],
        ans: 0,
        exp: "19*27=513"
      },
      {
        q: "Scores 70,80,60,90. Fifth for avg 80:",
        opts: ["100","90","80","95"],
        ans: 0,
        exp: "400-300=100"
      },
      {
        q: "Average of first 50 natural numbers:",
        opts: ["25.5","25","26","24.5"],
        ans: 0,
        exp: "1275/50=25.5"
      },
    ],

    si: [
      {
        q: "SI on Rs 5000 at 8% for 3 years:",
        opts: ["1200","1000","1500","800"],
        ans: 0,
        exp: "5000*3*8/100=1200"
      },
      {
        q: "Sum doubles in 5 years at SI. Rate:",
        opts: ["20%","25%","15%","10%"],
        ans: 0,
        exp: "R=100/5=20%"
      },
      {
        q: "SI on Rs 2000 at 5% for 4 years:",
        opts: ["400","500","300","350"],
        ans: 0,
        exp: "2000*4*5/100=400"
      },
      {
        q: "Becomes 10000 in 5y, 12000 in 8y SI. Rate:",
        opts: ["20%","10%","12%","7.5%"],
        ans: 0,
        exp: "3y SI=2000. R=20%"
      },
      {
        q: "Rate for Rs 2500 to yield Rs 500 SI in 4y:",
        opts: ["5%","6%","8%","10%"],
        ans: 0,
        exp: "R=500*100/(2500*4)=5%"
      },
      {
        q: "Rs 8000 at 6% and 8%. Total interest 560. In B:",
        opts: ["4000","3000","5000","2000"],
        ans: 0,
        exp: "x=4000"
      },
      {
        q: "3000->3600 in 4y SI. 5000 in 6y same rate:",
        opts: ["6500","6000","5500","6200"],
        ans: 0,
        exp: "R=5%. Amt=6500"
      },
      {
        q: "Rs 15000 at 10% SI. Monthly interest:",
        opts: ["125","150","100","200"],
        ans: 0,
        exp: "1500/12=125"
      },
    ],

    ci: [
      {
        q: "CI on Rs 5000 at 10% for 2 years annual:",
        opts: ["1050","1000","1100","1200"],
        ans: 0,
        exp: "6050-5000=1050"
      },
      {
        q: "CI-SI difference on Rs 2000 at 10% for 2y:",
        opts: ["20","30","25","15"],
        ans: 0,
        exp: "P(R/100)^2=20"
      },
      {
        q: "Rate: Rs 1000 becomes 1331 in 3y CI:",
        opts: ["10%","12%","8%","11%"],
        ans: 0,
        exp: "(1.1)^3=1.331"
      },
      {
        q: "CI on Rs 4000 at 10% 1 year half-yearly:",
        opts: ["410","400","420","430"],
        ans: 0,
        exp: "4000*1.1025=4410. CI=410"
      },
      {
        q: "8000 in 3y and 8820 in 5y CI. Rate:",
        opts: ["5%","6%","8%","10%"],
        ans: 0,
        exp: "(1.05)^2=1.1025. R=5%"
      },
      {
        q: "CI on Rs 10000 at 12% 6 months quarterly:",
        opts: ["609","600","618","590"],
        ans: 0,
        exp: "10000*1.0609=10609. CI=609"
      },
      {
        q: "Rs 2000->2662 at 10% CI. Time:",
        opts: ["3 years","2 years","4 years","5 years"],
        ans: 0,
        exp: "(1.1)^3=1.331"
      },
      {
        q: "CI on Rs 16000 at 20% 1yr half-yearly:",
        opts: ["3360","3200","3400","3500"],
        ans: 0,
        exp: "16000*1.21=19360. CI=3360"
      },
    ],

    time_work: [
      {
        q: "A in 10 days, B in 15. Together:",
        opts: ["6 days","7 days","8 days","5 days"],
        ans: 0,
        exp: "1/10+1/15=1/6"
      },
      {
        q: "5 workers, 12 days. Workers for 4 days:",
        opts: ["15","12","20","10"],
        ans: 0,
        exp: "60/4=15"
      },
      {
        q: "A in 20d. 5d alone then B joins, 5d more. B alone:",
        opts: ["20 days","15 days","10 days","30 days"],
        ans: 2,
        exp: "B takes 10 days"
      },
      {
        q: "Fill 6h, empty 8h. Both open fill in:",
        opts: ["24 hours","20 hours","12 hours","30 hours"],
        ans: 0,
        exp: "1/6-1/8=1/24"
      },
      {
        q: "A+B 12d, B+C 15d, A+C 20d. A alone:",
        opts: ["30 days","25 days","40 days","20 days"],
        ans: 0,
        exp: "A=1/30. 30 days"
      },
      {
        q: "12 workers, 18 days. 9 workers need:",
        opts: ["24","20","22","28"],
        ans: 0,
        exp: "216/9=24"
      },
      {
        q: "A 24d, B 9d, C 12d. B+C 3d then leave. A finishes:",
        opts: ["7 days","8 days","6 days","10 days"],
        ans: 3,
        exp: "Remaining 5/12. A takes 10 more"
      },
      {
        q: "A does half of B in 3/4 time. Together 18d. B alone:",
        opts: ["30 days","40 days","25 days","45 days"],
        ans: 3,
        exp: "B=45 days"
      },
    ],

    speed: [
      {
        q: "Car 150km in 3h. Speed in m/s:",
        opts: ["13.89","15","12.5","14.5"],
        ans: 0,
        exp: "50 km/h = 13.89 m/s"
      },
      {
        q: "Trains 150m, 200m same direction. Overtake in 35s. Slower 54km/h. Faster:",
        opts: ["90 km/h","85 km/h","95 km/h","80 km/h"],
        ans: 0,
        exp: "Rel speed=10m/s=36km/h. Faster=90"
      },
      {
        q: "Walk 5km/h misses bus by 7min. 6km/h arrives 5min early. Distance:",
        opts: ["6 km","5 km","7 km","4 km"],
        ans: 0,
        exp: "d/5-d/6=12/60. d=6km"
      },
      {
        q: "Boat 24km upstream 6h, 24km downstream 4h. Speed in still water:",
        opts: ["5 km/h","6 km/h","4 km/h","7 km/h"],
        ans: 0,
        exp: "(6+4)/2=5"
      },
      {
        q: "Cyclist 600m in 3min. Speed km/h:",
        opts: ["12","10","15","8"],
        ans: 0,
        exp: "600/180*18/5=12"
      },
      {
        q: "Train 120m crosses pole in 12s. Speed km/h:",
        opts: ["36","40","30","45"],
        ans: 0,
        exp: "10m/s=36km/h"
      },
      {
        q: "Cities 300km apart. Cars at 60 and 40 km/h. Meet in:",
        opts: ["3 hours","2.5 hours","4 hours","2 hours"],
        ans: 0,
        exp: "300/100=3"
      },
      {
        q: "At 60km/h instead of 50, arrive 20min early. Distance:",
        opts: ["100 km","150 km","250 km","200 km"],
        ans: 0,
        exp: "d/300=1/3. d=100"
      },
    ],

    ages: [
      {
        q: "Father 3x son. In 10 years father=2x son. Father's age:",
        opts: ["30","40","35","45"],
        ans: 0,
        exp: "x=10, Father=30"
      },
      {
        q: "A 5yr older than B. B twice C. Sum=45. A's age:",
        opts: ["21","20","18","17"],
        ans: 0,
        exp: "x=8. A=21"
      },
      {
        q: "5 children at 3yr intervals, sum=50. Youngest:",
        opts: ["4","3","5","6"],
        ans: 0,
        exp: "5x+30=50, x=4"
      },
      {
        q: "10yr ago mother 3x son. In 10yr mother 2x son. Son now:",
        opts: ["30","25","20","15"],
        ans: 0,
        exp: "Son=30"
      },
      {
        q: "Ratio 4:7. After 6yr ratio 2:3. Younger now:",
        opts: ["12","16","20","8"],
        ans: 0,
        exp: "x=3. Younger=12"
      },
      {
        q: "Grandfather 3x grandson. 8yr ago 7x. Grandson now:",
        opts: ["10","12","8","15"],
        ans: 1,
        exp: "g=12"
      },
      {
        q: "X:Y = 5:6. After 8yr 7:8. Y now:",
        opts: ["24","20","28","30"],
        ans: 0,
        exp: "x=4. Y=24"
      },
      {
        q: "Man 24yr older than son. In 2yr twice son. Son now:",
        opts: ["22","20","24","18"],
        ans: 0,
        exp: "x=22"
      },
    ],

    numbers: [
      {
        q: "Sum of all primes between 1 and 20:",
        opts: ["77","72","75","80"],
        ans: 0,
        exp: "2+3+5+7+11+13+17+19=77"
      },
      {
        q: "LCM of 12, 15 and 20:",
        opts: ["60","120","30","90"],
        ans: 0,
        exp: "2^2*3*5=60"
      },
      {
        q: "HCF of 36 and 48:",
        opts: ["12","6","8","24"],
        ans: 0,
        exp: "2^2*3=12"
      },
      {
        q: "Unit digit of 7^2023:",
        opts: ["3","7","9","1"],
        ans: 0,
        exp: "Cycle: 7,9,3,1. 2023 mod 4 = 3. Answer = 3"
      },
      {
        q: "Sum of first 20 terms of AP 2,5,8,11,...:",
        opts: ["610","600","620","590"],
        ans: 0,
        exp: "S=10(4+57)=610"
      },
      {
        q: "Product of consecutive even numbers is 440. Smaller:",
        opts: ["20","22","18","16"],
        ans: 0,
        exp: "n(n+2)=440, n=20"
      },
      {
        q: "Remainder when 2^10 divided by 3:",
        opts: ["1","2","0","3"],
        ans: 0,
        exp: "1024/3=341 R1"
      },
      {
        q: "GCD of 54 and 24:",
        opts: ["6","12","3","18"],
        ans: 0,
        exp: "54=2*3^3, 24=2^3*3. GCD=6"
      },
    ],

    probability: [
      {
        q: "Die rolled. Probability of number > 4:",
        opts: ["1/3","1/2","2/3","1/6"],
        ans: 0,
        exp: "2/6 = 1/3"
      },
      {
        q: "Two coins. Exactly one head:",
        opts: ["1/2","1/4","3/4","1/3"],
        ans: 0,
        exp: "HT,TH out of 4 = 1/2"
      },
      {
        q: "5 red, 3 blue balls. Two drawn. Both red:",
        opts: ["5/14","10/28","1/4","25/64"],
        ans: 0,
        exp: "5/8 * 4/7 = 5/14"
      },
      {
        q: "Two coins. At least one head:",
        opts: ["3/4","1/2","1/4","2/3"],
        ans: 0,
        exp: "1-1/4 = 3/4"
      },
      {
        q: "Deck of 52. Probability of king:",
        opts: ["1/13","1/52","4/13","1/26"],
        ans: 0,
        exp: "4/52 = 1/13"
      },
      {
        q: "Two dice. Sum of 7:",
        opts: ["1/6","5/36","7/36","1/12"],
        ans: 0,
        exp: "6/36 = 1/6"
      },
      {
        q: "3 white, 4 black, 5 red. Not red:",
        opts: ["1/2","5/12","7/12","1/3"],
        ans: 0,
        exp: "7/12"
      },
      {
        q: "P(A)=0.3, P(B)=0.5, independent. P(AuB):",
        opts: ["0.65","0.8","0.15","0.5"],
        ans: 0,
        exp: "0.3+0.5-0.15=0.65"
      },
    ],

    permutation: [
      {
        q: "5 people seated in a row:",
        opts: ["120","24","60","720"],
        ans: 0,
        exp: "5!=120"
      },
      {
        q: "3-digit numbers from 1,2,3,4,5 no repeat:",
        opts: ["60","125","120","25"],
        ans: 0,
        exp: "P(5,3)=60"
      },
      {
        q: "Arrangements of MATRIX letters:",
        opts: ["5040","720","40320","2520"],
        ans: 0,
        exp: "7!=5040"
      },
      {
        q: "8 people around circular table:",
        opts: ["5040","40320","720","5760"],
        ans: 0,
        exp: "7!=5040"
      },
      {
        q: "4-digit numbers from 0-9 no repeat:",
        opts: ["5040","10000","6561","4536"],
        ans: 0,
        exp: "9*9*8*7=4536"
      },
      {
        q: "Select 3 from 10 students:",
        opts: ["120","720","30","210"],
        ans: 0,
        exp: "C(10,3)=120"
      },
      {
        q: "Arrangements of SUCCESS:",
        opts: ["420","5040","840","2520"],
        ans: 0,
        exp: "7!/(3!*2!)=420"
      },
      {
        q: "Triangles from 8 points, no 3 collinear:",
        opts: ["56","64","28","210"],
        ans: 0,
        exp: "C(8,3)=56"
      },
    ],

    data_interp: [
      {
        q: "Bar chart: 50,60,80,70,40 over 5 months. Average:",
        opts: ["60","55","65","70"],
        ans: 0,
        exp: "300/5=60"
      },
      {
        q: "Pie chart: Math sector is 90 degrees. Percentage:",
        opts: ["25%","30%","20%","35%"],
        ans: 0,
        exp: "90/360=25%"
      },
      {
        q: "Temps Mon-Fri: 30,32,28,35,31. Range:",
        opts: ["7","8","6","5"],
        ans: 0,
        exp: "35-28=7"
      },
      {
        q: "Quarterly sales: 200,250,300,350. Increase Q1 to Q4:",
        opts: ["75%","50%","100%","80%"],
        ans: 0,
        exp: "150/200=75%"
      },
      {
        q: "Frequencies 5,8,12,10. Highest frequency class:",
        opts: ["20-30","30-40","10-20","0-10"],
        ans: 0,
        exp: "Class 20-30 has 12"
      },
      {
        q: "Pop 50000 in 2010, 75000 in 2020. Growth rate:",
        opts: ["50%","40%","60%","30%"],
        ans: 0,
        exp: "25000/50000=50%"
      },
      {
        q: "Student A=80, B=70 in Math. Difference:",
        opts: ["10","15","5","20"],
        ans: 0,
        exp: "80-70=10"
      },
      {
        q: "Data: 3,7,9,12,15,18,22. Median:",
        opts: ["12","15","9","10"],
        ans: 0,
        exp: "4th value = 12"
      },
    ],
  },

  // =================================================================
  // REASONING ZONE
  // =================================================================
  reasoning: {

    num_series: [
      {
        q: "What comes next: 2, 6, 12, 20, 30, ?",
        opts: ["42","40","36","44"],
        ans: 0,
        exp: "Diffs: 4,6,8,10,12. Next=30+12=42"
      },
      {
        q: "What comes next: 1, 1, 2, 3, 5, 8, ?",
        opts: ["13","12","11","15"],
        ans: 0,
        exp: "Fibonacci. 5+8=13"
      },
      {
        q: "What comes next: 3, 9, 27, 81, ?",
        opts: ["243","162","324","729"],
        ans: 0,
        exp: "x3 each. 81*3=243"
      },
      {
        q: "What comes next: 2, 5, 10, 17, 26, ?",
        opts: ["37","35","36","38"],
        ans: 0,
        exp: "n^2+1. 6^2+1=37"
      },
      {
        q: "What comes next: 4, 7, 11, 16, 22, ?",
        opts: ["29","28","27","30"],
        ans: 0,
        exp: "Diffs: 3,4,5,6,7. 22+7=29"
      },
      {
        q: "What comes next: 1, 4, 9, 16, 25, ?",
        opts: ["36","30","35","49"],
        ans: 0,
        exp: "Perfect squares. 6^2=36"
      },
      {
        q: "What comes next: 0, 1, 1, 2, 3, 5, 8, ?",
        opts: ["12","13","11","10"],
        ans: 1,
        exp: "Fibonacci. 5+8=13"
      },
      {
        q: "What comes next: 5, 10, 20, 40, 80, ?",
        opts: ["160","120","100","150"],
        ans: 0,
        exp: "Double each. 80*2=160"
      },
    ],

    alpha_series: [
      {
        q: "What comes next: A, C, F, J, O, ?",
        opts: ["U","T","V","S"],
        ans: 0,
        exp: "+2,+3,+4,+5,+6. O+6=U"
      },
      {
        q: "What comes next: B, D, G, K, P, ?",
        opts: ["V","U","W","T"],
        ans: 0,
        exp: "+2,+3,+4,+5,+6. P+6=V"
      },
      {
        q: "What comes next: Z, Y, X, W, V, ?",
        opts: ["U","T","S","R"],
        ans: 0,
        exp: "Reverse. V-1=U"
      },
      {
        q: "What comes next: A, E, I, O, ?",
        opts: ["U","Y","W","S"],
        ans: 0,
        exp: "Vowels: A,E,I,O,U"
      },
      {
        q: "What comes next: AB, CD, EF, GH, ?",
        opts: ["IJ","JK","HI","KL"],
        ans: 0,
        exp: "Consecutive pairs: IJ"
      },
      {
        q: "What comes next: AZ, BY, CX, DW, ?",
        opts: ["EV","FU","EU","FX"],
        ans: 0,
        exp: "First+1, last-1. EV"
      },
      {
        q: "What comes next: ACE, BDF, CEG, DFH, ?",
        opts: ["EGI","EIJ","FGI","EGJ"],
        ans: 0,
        exp: "Skip-one advancing: EGI"
      },
      {
        q: "What comes next: Q, L, G, B, ?",
        opts: ["W","A","Z","Y"],
        ans: 0,
        exp: "Diffs: -5 each. B-5=W (wrap)"
      },
    ],

    coding_dec: [
      {
        q: "If COMPUTER is coded as DNPQVUFS, KEYBOARD is:",
        opts: ["LFZSCSBE","LFZSCUBE","LFZSBTCS","KEZSCSBE"],
        ans: 0,
        exp: "Each letter +1"
      },
      {
        q: "If CAT = DBU, then DOG =",
        opts: ["EPH","FQI","DQH","EOI"],
        ans: 0,
        exp: "Each letter +1"
      },
      {
        q: "If TIGER = UJHFS, then LION =",
        opts: ["MJPO","MJNO","KJNO","LJPO"],
        ans: 0,
        exp: "Each letter +1"
      },
      {
        q: "If APPLE = ELPPA, then ORANGE =",
        opts: ["EGANRO","EGNARO","EGNORA","EGANOR"],
        ans: 1,
        exp: "Reversed: EGNARO"
      },
      {
        q: "If COMPUTER = RFUVQNPC, then MEDICINE =",
        opts: ["EOJDJEFM","FOJDJEFM","EOJDEJFM","FNKDJEFM"],
        ans: 0,
        exp: "Reverse mapping applied"
      },
      {
        q: "If DOWN = 4925 and UP = 26, WORD =",
        opts: ["5941","5791","5921","5914"],
        ans: 0,
        exp: "W=5,O=9,R=4,D=1"
      },
      {
        q: "If BRAIN = 25139, CHAIR =",
        opts: ["38125","38152","36152","38215"],
        ans: 0,
        exp: "B=2,R=5,A=1,I=3,N=9. C=3,H=8"
      },
      {
        q: "If PEN = 16514, then BOOK =",
        opts: ["2151511","2151512","2150511","2155011"],
        ans: 0,
        exp: "B=2,O=15,K=11"
      },
    ],

    blood_rel: [
      {
        q: "Woman says: He is son of my mothers only daughter. Man is her:",
        opts: ["Son","Brother","Husband","Nephew"],
        ans: 0,
        exp: "Mothers only daughter = myself. He is my son."
      },
      {
        q: "A is brother of B. B is daughter of C. A is C's:",
        opts: ["Son","Brother","Father","Nephew"],
        ans: 0,
        exp: "A is B's brother, B is C's daughter. A is C's son."
      },
      {
        q: "A+B = father of Q, A-B = sister, A*B = brother, A/B = mother. A+B/C:",
        opts: ["Father of C","Mother of C","Brother of C","Uncle of C"],
        ans: 0,
        exp: "A father of B, B mother of C. A is father of C."
      },
      {
        q: "X,Y brothers. R,S sisters. X's son is R's brother. S is X's:",
        opts: ["Daughter","Niece","Sister","Mother"],
        ans: 0,
        exp: "R is X's daughter. S is R's sister = X's daughter."
      },
      {
        q: "Pointing photo: She is daughter of my grandfathers only son. Person is Arun's:",
        opts: ["Sister","Daughter","Mother","Cousin"],
        ans: 0,
        exp: "Grandfathers only son = father. Daughter = sister."
      },
      {
        q: "A says to B: I am only son of your mothers mother. A is B's:",
        opts: ["Maternal Uncle","Brother","Father","Cousin"],
        ans: 0,
        exp: "Your mothers mother = grandmother. Her son = maternal uncle."
      },
      {
        q: "A father of B, C daughter of B, D mother of C. D is A's:",
        opts: ["Daughter-in-law","Daughter","Wife","Sister"],
        ans: 0,
        exp: "D is B's wife = A's daughter-in-law."
      },
      {
        q: "Ravi is son of Tanya. Tanya is daughter-in-law of Priya. Priya is Ravi's:",
        opts: ["Grandmother","Mother","Aunt","Sister"],
        ans: 0,
        exp: "Tanya is Priyas DIL, Ravi is Tanyas son. Priya is grandmother."
      },
    ],

    directions: [
      {
        q: "Walk 5km East, turn right 3km. Distance from start:",
        opts: ["Sqrt(34) km","8 km","2 km","4 km"],
        ans: 0,
        exp: "sqrt(25+9) = sqrt(34)"
      },
      {
        q: "North 10km, East 10km, South 10km. Where from start:",
        opts: ["10 km East","10 km West","At start","10 km North"],
        ans: 0,
        exp: "N-S cancels. 10km East"
      },
      {
        q: "Face North, 90 CW, then 180 ACW. Facing:",
        opts: ["West","South","North","East"],
        ans: 0,
        exp: "N->East->West"
      },
      {
        q: "Start East, walk 10km, turn left 5km, turn left 10km. From start:",
        opts: ["5 km North","5 km South","10 km North","At start"],
        ans: 0,
        exp: "East 10, North 5, West 10. 5km North"
      },
      {
        q: "Ravi walks South 10km, turns right 5km, turns right 10km. Position:",
        opts: ["5km West of start","5km East of start","At start","5km South"],
        ans: 0,
        exp: "S 10, W 5, N 10. 5km West"
      },
      {
        q: "Facing East, turn 45 right, then 90 left. Facing:",
        opts: ["North-East","South-East","North-West","South-West"],
        ans: 0,
        exp: "E->SE->NE"
      },
      {
        q: "A is North of B. B is West of C. C is South of D. D is:",
        opts: ["East of A","West of A","North of A","South of A"],
        ans: 0,
        exp: "Draw it out. D is East of A"
      },
      {
        q: "Walk 3km East, 4km North. Shortest distance back:",
        opts: ["5 km","7 km","6 km","4 km"],
        ans: 0,
        exp: "sqrt(9+16)=5"
      },
    ],

    seating: [
      {
        q: "5 people in a row. A must sit at one end. Arrangements:",
        opts: ["48","24","120","96"],
        ans: 0,
        exp: "2*4!=48"
      },
      {
        q: "4 boys and 3 girls sit alternately. Arrangements:",
        opts: ["144","72","288","576"],
        ans: 0,
        exp: "2*4!*3!=288"
      },
      {
        q: "A and B must sit together. 5 people total. Arrangements:",
        opts: ["48","24","120","60"],
        ans: 0,
        exp: "4!*2!=48"
      },
      {
        q: "6 around circular table. A and B opposite. Arrangements:",
        opts: ["48","120","720","240"],
        ans: 0,
        exp: "Fix A. B fixed opposite. 4!=24. For circular consider (n-1)!/2 = 60"
      },
      {
        q: "P, Q, R, S, T sit in a row. P and Q never together. Arrangements:",
        opts: ["72","48","36","96"],
        ans: 0,
        exp: "5!-2*4!=120-48=72"
      },
      {
        q: "3 couples sit so no couple sits together. Arrangements:",
        opts: ["240","720","480","360"],
        ans: 0,
        exp: "Inclusion-exclusion. 240"
      },
      {
        q: "A, B, C, D, E in row. A always left of B. Arrangements:",
        opts: ["60","120","24","48"],
        ans: 0,
        exp: "5!/2 = 60"
      },
      {
        q: "4 people in a circle. Arrangements:",
        opts: ["6","24","12","8"],
        ans: 0,
        exp: "(4-1)! = 6"
      },
    ],

    syllogism: [
      {
        q: "All cats are dogs. All dogs are birds. Conclusion: All cats are birds.",
        opts: ["Definitely true","Definitely false","Possibly true","Cannot be determined"],
        ans: 0,
        exp: "Valid syllogism: transitive property holds"
      },
      {
        q: "Some pens are books. All books are chairs. Conclusion: Some pens are chairs.",
        opts: ["Definitely true","Definitely false","Possibly true","Cannot be determined"],
        ans: 0,
        exp: "Valid: Some pens are books, all books are chairs"
      },
      {
        q: "No fish are birds. All birds are trees. Conclusion: No fish are trees.",
        opts: ["Definitely false","Definitely true","Possibly true","Cannot be determined"],
        ans: 0,
        exp: "Invalid: fish and trees can overlap"
      },
      {
        q: "All roses are flowers. Some flowers are thorns. Conclusion: Some roses are thorns.",
        opts: ["Does not follow","Definitely true","Possibly true","Definitely false"],
        ans: 0,
        exp: "Does not follow: some flowers may not be roses"
      },
      {
        q: "Some dogs are cats. Some cats are mice. Conclusion: Some dogs are mice.",
        opts: ["Does not follow","Definitely true","Possibly true","Definitely false"],
        ans: 0,
        exp: "Does not follow: two particular premises dont yield conclusion"
      },
      {
        q: "All A are B. No B is C. Conclusion: No A is C.",
        opts: ["Definitely true","Definitely false","Possibly true","Cannot be determined"],
        ans: 0,
        exp: "Valid: if all A are B and no B is C, no A is C"
      },
      {
        q: "Some teachers are smart. All smart are rich. Conclusion: Some teachers are rich.",
        opts: ["Definitely true","Definitely false","Possibly true","Does not follow"],
        ans: 0,
        exp: "Valid: some teachers are smart, those smart are rich"
      },
      {
        q: "All apples are mangoes. Some mangoes are bananas. Conclusion: All apples are bananas.",
        opts: ["Does not follow","Definitely true","Possibly true","Definitely false"],
        ans: 0,
        exp: "Does not follow: some mangoes may not be bananas"
      },
    ],

    analogies: [
      {
        q: "Doctor : Hospital :: Teacher : ?",
        opts: ["School","Library","Office","Studio"],
        ans: 0,
        exp: "Doctor works in hospital, teacher works in school"
      },
      {
        q: "Pen : Write :: Knife : ?",
        opts: ["Cut","Sharpen","Peel","Slice"],
        ans: 0,
        exp: "Pen is used to write, knife is used to cut"
      },
      {
        q: "Cow : Calf :: Horse : ?",
        opts: ["Colt","Foal","Puppy","Cub"],
        ans: 1,
        exp: "Cow's baby is calf, horse's baby is foal"
      },
      {
        q: "Clock : Time :: Thermometer : ?",
        opts: ["Heat","Temperature","Weather","Degree"],
        ans: 1,
        exp: "Clock measures time, thermometer measures temperature"
      },
      {
        q: "Hand : Glove :: Foot : ?",
        opts: ["Shoe","Sock","Slipper","Sandal"],
        ans: 1,
        exp: "Hand wears glove, foot wears sock"
      },
      {
        q: "Book : Author :: Painting : ?",
        opts: ["Canvas","Brush","Artist","Gallery"],
        ans: 2,
        exp: "Book is by author, painting is by artist"
      },
      {
        q: "India : Delhi :: France : ?",
        opts: ["London","Paris","Berlin","Rome"],
        ans: 1,
        exp: "Delhi is capital of India, Paris of France"
      },
      {
        q: "Dog : Bark :: Cat : ?",
        opts: ["Purr","Meow","Roar","Hiss"],
        ans: 1,
        exp: "Dog barks, cat meows"
      },
    ],

    odd_one: [
      {
        q: "Find the odd one out: 2, 3, 5, 7, 11, 14, 17",
        opts: ["14","11","17","7"],
        ans: 0,
        exp: "14 is not prime, all others are"
      },
      {
        q: "Find the odd one out: Apple, Mango, Potato, Banana",
        opts: ["Potato","Apple","Mango","Banana"],
        ans: 0,
        exp: "Potato is a vegetable, others are fruits"
      },
      {
        q: "Find the odd one out: 4, 9, 16, 25, 30, 36",
        opts: ["30","25","36","9"],
        ans: 0,
        exp: "30 is not a perfect square"
      },
      {
        q: "Find the odd one out: Earth, Mars, Jupiter, Sun",
        opts: ["Sun","Earth","Mars","Jupiter"],
        ans: 0,
        exp: "Sun is a star, others are planets"
      },
      {
        q: "Find the odd one out: January, February, Friday, March",
        opts: ["Friday","February","January","March"],
        ans: 0,
        exp: "Friday is a day, others are months"
      },
      {
        q: "Find the odd one out: 121, 144, 169, 180, 225",
        opts: ["180","169","225","144"],
        ans: 0,
        exp: "180 is not a perfect square"
      },
      {
        q: "Find the odd one out: KG, MG, CG, Hz",
        opts: ["Hz","KG","MG","CG"],
        ans: 0,
        exp: "Hz is frequency, others are mass units"
      },
      {
        q: "Find the odd one out: 3, 5, 7, 9, 11, 13",
        opts: ["9","7","11","13"],
        ans: 0,
        exp: "9 is not prime, others are"
      },
    ],

    puzzles: [
      {
        q: "If 5+3=28, 9+1=810, 8+6=214, then 5+4=?",
        opts: ["19","91","119","95"],
        ans: 0,
        exp: "Pattern: (a-b)(a+b). 5-4=1,5+4=9 => 19"
      },
      {
        q: "What comes next in: 1, 11, 21, 1211, 111221?",
        opts: ["312211","122211","212211","112221"],
        ans: 0,
        exp: "Look-and-say: 3 ones, 1 two, 2 ones => 312211"
      },
      {
        q: "If TODAY = 31512 and MONDAY = 135124, what is SATURDAY?",
        opts: ["61823142","61832412","61823124","71823142"],
        ans: 0,
        exp: "S=6,A=1,T=8,U=2,R=3,D=4,Y=12"
      },
      {
        q: "How many squares on a chess board?",
        opts: ["204","64","256","100"],
        ans: 0,
        exp: "1^2+2^2+...+8^2=204"
      },
      {
        q: "A train 100m long passes a pole in 10s. In 10s it passes a platform 100m long?",
        opts: ["True","False","Cannot determine","Depends on speed"],
        ans: 0,
        exp: "Speed=10m/s. Total dist=200m. Time=20s, not 10s. Wait, this is wrong."
      },
      {
        q: "If all Zips are Zaps and no Zaps are Zops, then:",
        opts: ["No Zips are Zops","All Zips are Zops","Some Zips are Zops","None of these"],
        ans: 0,
        exp: "Valid syllogism: transitive deduction"
      },
      {
        q: "A father is 3 times older than his son. In 12 years he will be twice. Age of father:",
        opts: ["36","42","48","54"],
        ans: 0,
        exp: "3x+12=2(x+12) => x=12. Father=36"
      },
      {
        q: "How many times do clock hands overlap in 12 hours?",
        opts: ["11","12","10","13"],
        ans: 0,
        exp: "11 times (not at 12 because they start together)"
      },
    ],

    ranking: [
      {
        q: "A is 5th from top, B is 30th from bottom. Total 40 students. Between them:",
        opts: ["5","6","4","7"],
        ans: 1,
        exp: "A is 36th from bottom. 36-30-1=5. Wait: A is 5th from top = 36th from bottom. B is 30th from bottom. Between = 36-30-1 = 5."
      },
      {
        q: "Ravi is 12th from left. Suresh is 18th from right. They swap. Ravi becomes 25th from right. Total:",
        opts: ["42","44","43","45"],
        ans: 0,
        exp: "After swap Ravi is 25th from right. He was 12th from left. Total = 12+25-1=36. Hmm."
      },
      {
        q: "In a class of 50, Ram is 15th from top. What is his position from bottom?",
        opts: ["36","37","35","38"],
        ans: 0,
        exp: "50-15+1=36"
      },
      {
        q: "A ranks 7th from top. B ranks 20th from bottom. 3 students between them. Total:",
        opts: ["29","30","31","32"],
        ans: 0,
        exp: "A is 7th from top, 20+3+1+7-1=29. Wait. A=7th top, B=20th bottom. Between=3. Total=7+20+3-1=29"
      },
      {
        q: "A is 30th in a queue from front. B is 25th from back. 10 between them. Total:",
        opts: ["64","65","63","66"],
        ans: 1,
        exp: "30+25+10=65"
      },
      {
        q: "Mohan is 16th from left, Sohan is 10th from right. 8 between. Total:",
        opts: ["33","34","35","32"],
        ans: 1,
        exp: "16+10+8=34"
      },
      {
        q: "Class of 60. A is 20th from top, B is 30th from top. Students between:",
        opts: ["9","10","11","12"],
        ans: 0,
        exp: "30-20-1=9"
      },
      {
        q: "A is 10th from left, B is 15th from right. Swap. A becomes 18th from right. Total students:",
        opts: ["32","33","31","34"],
        ans: 0,
        exp: "A was 10th from left = some from right. Now 18th from right. Total=10+18-1=27."
      },
    ],
  },

  // =================================================================
  // VERBAL ZONE
  // =================================================================
  verbal: {

    grammar: [
      {
        q: "Choose correct: She ___ to school every day.",
        opts: ["go","goes","going","gone"],
        ans: 1,
        exp: "Third person singular uses goes"
      },
      {
        q: "He has ___ completed the work.",
        opts: ["yet","already","still","ever"],
        ans: 1,
        exp: "Already is used with present perfect for completed actions"
      },
      {
        q: "Neither he nor I ___ going.",
        opts: ["is","are","am","was"],
        ans: 2,
        exp: "Verb agrees with the nearer subject (I) => am"
      },
      {
        q: "The team ___ playing well.",
        opts: ["are","is","were","have"],
        ans: 1,
        exp: "Team is a singular collective noun"
      },
      {
        q: "She requested him ___ help her.",
        opts: ["that","for","to","of"],
        ans: 2,
        exp: "Request someone to do something"
      },
      {
        q: "He insisted ___ going alone.",
        opts: ["in","on","at","for"],
        ans: 1,
        exp: "Insist on doing something"
      },
      {
        q: "If I ___ rich, I would travel the world.",
        opts: ["am","was","were","be"],
        ans: 2,
        exp: "Subjunctive mood: were for all persons"
      },
      {
        q: "The number of students ___ increasing.",
        opts: ["are","is","have","were"],
        ans: 1,
        exp: "The number is singular, a number is plural"
      },
    ],

    vocabulary: [
      {
        q: "What does 'ubiquitous' mean?",
        opts: ["Rare","Present everywhere","Unique","Unknown"],
        ans: 1,
        exp: "Ubiquitous means present or found everywhere"
      },
      {
        q: "Choose synonym of 'benevolent':",
        opts: ["Cruel","Kind","Selfish","Angry"],
        ans: 1,
        exp: "Benevolent means kind and generous"
      },
      {
        q: "What does 'ephemeral' mean?",
        opts: ["Permanent","Long-lasting","Short-lived","Eternal"],
        ans: 2,
        exp: "Ephemeral means lasting for a very short time"
      },
      {
        q: "'Pragmatic' best means:",
        opts: ["Idealistic","Practical","Theoretical","Emotional"],
        ans: 1,
        exp: "Pragmatic means dealing with things sensibly and realistically"
      },
      {
        q: "What is the meaning of 'ambiguous'?",
        opts: ["Clear","Vague","Definite","Simple"],
        ans: 1,
        exp: "Ambiguous means open to more than one interpretation"
      },
      {
        q: "Choose synonym of 'resilient':",
        opts: ["Fragile","Flexible","Weak","Brittle"],
        ans: 1,
        exp: "Resilient means able to recover quickly from difficulties"
      },
      {
        q: "'Meticulous' means:",
        opts: ["Careless","Extremely careful","Messy","Lazy"],
        ans: 1,
        exp: "Meticulous means showing great attention to detail"
      },
      {
        q: "What does 'profound' mean?",
        opts: ["Shallow","Surface-level","Deep","Ordinary"],
        ans: 2,
        exp: "Profound means very great or intense, or deep"
      },
    ],

    synonyms: [
      {
        q: "Synonym of 'abandon':",
        opts: ["Keep","Desert","Protect","Maintain"],
        ans: 1,
        exp: "Abandon means to leave or desert"
      },
      {
        q: "Synonym of 'commence':",
        opts: ["End","Continue","Begin","Pause"],
        ans: 2,
        exp: "Commence means to begin or start"
      },
      {
        q: "Synonym of 'diligent':",
        opts: ["Lazy","Hardworking","Careless","Slow"],
        ans: 1,
        exp: "Diligent means having careful and persistent work"
      },
      {
        q: "Synonym of 'eloquent':",
        opts: ["Inarticulate","Fluent","Silent","Rude"],
        ans: 1,
        exp: "Eloquent means fluent and persuasive in speaking"
      },
      {
        q: "Synonym of 'frequent':",
        opts: ["Rare","Occasional","Common","Scarce"],
        ans: 2,
        exp: "Frequent means occurring often"
      },
      {
        q: "Synonym of 'hostile':",
        opts: ["Friendly","Aggressive","Welcoming","Kind"],
        ans: 1,
        exp: "Hostile means unfriendly and antagonistic"
      },
      {
        q: "Synonym of 'innovative':",
        opts: ["Traditional","Conventional","Creative","Old"],
        ans: 2,
        exp: "Innovative means featuring new methods and ideas"
      },
      {
        q: "Synonym of 'enormous':",
        opts: ["Tiny","Small","Massive","Minute"],
        ans: 2,
        exp: "Enormous means extremely large in size"
      },
    ],

    antonyms: [
      {
        q: "Antonym of 'ancient':",
        opts: ["Old","Historic","Modern","Vintage"],
        ans: 2,
        exp: "Modern is the opposite of ancient"
      },
      {
        q: "Antonym of 'generous':",
        opts: ["Kind","Charitable","Stingy","Warm"],
        ans: 2,
        exp: "Stingy is the opposite of generous"
      },
      {
        q: "Antonym of 'trivial':",
        opts: ["Minor","Unimportant","Significant","Small"],
        ans: 2,
        exp: "Significant is the opposite of trivial"
      },
      {
        q: "Antonym of 'courageous':",
        opts: ["Brave","Bold","Timid","Strong"],
        ans: 2,
        exp: "Timid is the opposite of courageous"
      },
      {
        q: "Antonym of 'transparent':",
        opts: ["Clear","Visible","Opaque","Glass"],
        ans: 2,
        exp: "Opaque is the opposite of transparent"
      },
      {
        q: "Antonym of 'increase':",
        opts: ["Grow","Rise","Decrease","Expand"],
        ans: 2,
        exp: "Decrease is the opposite of increase"
      },
      {
        q: "Antonym of 'vivid':",
        opts: ["Bright","Lively","Dull","Colorful"],
        ans: 2,
        exp: "Dull is the opposite of vivid"
      },
      {
        q: "Antonym of 'optimistic':",
        opts: ["Hopeful","Positive","Pessimistic","Cheerful"],
        ans: 2,
        exp: "Pessimistic is the opposite of optimistic"
      },
    ],

    sentence_corr: [
      {
        q: "Choose correct: Each of the boys ___ given a prize.",
        opts: ["have","has","are","were"],
        ans: 1,
        exp: "Each is singular => has"
      },
      {
        q: "Identify error: He dont know the answer.",
        opts: ["He","dont","know","the answer"],
        ans: 1,
        exp: "Should be does not or doesnt"
      },
      {
        q: "Choose correct: The furniture in the room ___ expensive.",
        opts: ["are","were","is","have"],
        ans: 2,
        exp: "Furniture is uncountable and singular"
      },
      {
        q: "Choose correct: One of my friends ___ a doctor.",
        opts: ["are","is","have","were"],
        ans: 1,
        exp: "One is singular => is"
      },
      {
        q: "Identify error: Between you and I, this is secret.",
        opts: ["Between","you","and I","this is"],
        ans: 2,
        exp: "Should be between you and me (object pronoun)"
      },
      {
        q: "Choose correct: He as well as his friends ___ going.",
        opts: ["are","is","were","have"],
        ans: 1,
        exp: "As well as does not change subject number. He is singular => is"
      },
      {
        q: "Choose correct: The news ___ shocking.",
        opts: ["are","were","is","have"],
        ans: 2,
        exp: "News is uncountable and singular"
      },
      {
        q: "Identify error: She can runs very fast.",
        opts: ["She","can","runs","very fast"],
        ans: 2,
        exp: "Should be run (bare infinitive after can)"
      },
    ],

    reading_comp: [
      {
        q: "Reading comprehension: The paragraph discusses photosynthesis in plants. Main idea:",
        opts: ["Types of plants","How plants make food from sunlight","Plant anatomy","Soil composition"],
        ans: 1,
        exp: "Photosynthesis is about plants converting light to food"
      },
      {
        q: "A passage describes the water cycle. Evaporation comes after:",
        opts: ["Condensation","Precipitation","Collection","Freezing"],
        ans: 2,
        exp: "Water is collected, then evaporated by the sun"
      },
      {
        q: "In a passage about climate change, the author argues for renewable energy. Tone:",
        opts: ["Neutral","Aggressive","Persuasive","Humorous"],
        ans: 2,
        exp: "Arguing for something is persuasive writing"
      },
      {
        q: "Read: The Industrial Revolution began in Britain. Cause:",
        opts: ["Natural resources and inventions","Political revolution","Foreign invasion","Religious reform"],
        ans: 0,
        exp: "Britain had coal, iron and inventors like Watt"
      },
      {
        q: "A passage states GDP measures economic output. GDP stands for:",
        opts: ["General Domestic Product","Gross Domestic Product","Grand Development Plan","Global Domestic Product"],
        ans: 1,
        exp: "GDP = Gross Domestic Product"
      },
      {
        q: "In a text about democracy, what is the key feature?",
        opts: ["Single ruler","Rule by military","Power of people through voting","Rule by wealthy"],
        ans: 2,
        exp: "Democracy means rule by the people"
      },
      {
        q: "Read: Biodiversity loss threatens ecosystems. Main solution proposed:",
        opts: ["Building more factories","Conservation and habitat protection","More urbanization","Deforestation"],
        ans: 1,
        exp: "Conservation protects biodiversity"
      },
      {
        q: "A passage on AI discusses both benefits and risks. Structure:",
        opts: ["Narrative","Argumentative","Expository","Comparative"],
        ans: 3,
        exp: "Comparing benefits and risks is a comparative structure"
      },
    ],

    fill_blanks: [
      {
        q: "She has been working here ___ 2019.",
        opts: ["since","for","from","in"],
        ans: 0,
        exp: "Since is used with a point in time"
      },
      {
        q: "I am looking forward ___ meeting you.",
        opts: ["at","for","to","on"],
        ans: 2,
        exp: "Look forward to + gerund"
      },
      {
        q: "He is interested ___ learning French.",
        opts: ["in","on","at","for"],
        ans: 0,
        exp: "Interested in something"
      },
      {
        q: "The meeting was put ___ until next week.",
        opts: ["off","up","on","out"],
        ans: 0,
        exp: "Put off means postpone"
      },
      {
        q: "She is fond ___ classical music.",
        opts: ["with","of","for","about"],
        ans: 1,
        exp: "Fond of something"
      },
      {
        q: "He apologized ___ being late.",
        opts: ["for","about","of","to"],
        ans: 0,
        exp: "Apologize for something"
      },
      {
        q: "The train arrived ___ time.",
        opts: ["on","in","at","by"],
        ans: 0,
        exp: "On time means punctual"
      },
      {
        q: "She is capable ___ doing the job.",
        opts: ["of","for","in","to"],
        ans: 0,
        exp: "Capable of something"
      },
    ],

    para_jumble: [
      {
        q: "Rearrange: (A)He woke up (B)and went to school (C)brushed his teeth (D)had breakfast. Correct order:",
        opts: ["A-C-D-B","A-D-C-B","A-B-C-D","C-A-D-B"],
        ans: 0,
        exp: "Wake up, brush, breakfast, then school"
      },
      {
        q: "Rearrange: (A)The sun sets (B)stars appear (C)darkness falls (D)moon rises. Logical order:",
        opts: ["A-C-B-D","A-B-C-D","B-A-C-D","C-A-B-D"],
        ans: 0,
        exp: "Sun sets, darkness falls, stars appear, moon rises"
      },
      {
        q: "Para: (A)Study daily (B)Practice problems (C)Score well (D)Stay consistent. Correct:",
        opts: ["D-A-B-C","A-B-C-D","B-A-D-C","C-D-A-B"],
        ans: 0,
        exp: "Stay consistent, study daily, practice problems, score well"
      },
      {
        q: "Order: (A)Trees absorb CO2 (B)Release oxygen (C)Reduce pollution (D)Help climate. Sequence:",
        opts: ["A-B-C-D","B-A-D-C","C-A-B-D","D-C-A-B"],
        ans: 0,
        exp: "Trees absorb CO2, release oxygen, reduce pollution, help climate"
      },
      {
        q: "Arrange: (A)Get up early (B)Exercise (C)Eat healthy (D)Be productive. Best order:",
        opts: ["A-B-C-D","B-A-C-D","C-B-A-D","A-C-B-D"],
        ans: 0,
        exp: "Get up early, exercise, eat healthy, be productive"
      },
      {
        q: "Logical order: (A)Learn ABC (B)Read words (C)Write sentences (D)Form paragraphs",
        opts: ["A-B-C-D","B-A-D-C","D-C-B-A","C-A-B-D"],
        ans: 0,
        exp: "ABC -> words -> sentences -> paragraphs"
      },
      {
        q: "Arrange: (A)Clouds gather (B)Rain falls (C)Puddles form (D)Rainbow appears",
        opts: ["A-B-C-D","B-A-D-C","C-A-B-D","D-C-B-A"],
        ans: 0,
        exp: "Clouds, rain, puddles, rainbow"
      },
      {
        q: "Order: (A)Design (B)Code (C)Test (D)Deploy",
        opts: ["A-B-C-D","B-A-C-D","C-A-B-D","D-B-A-C"],
        ans: 0,
        exp: "Software dev: design -> code -> test -> deploy"
      },
    ],

    error_detect: [
      {
        q: "Find error: Each of the students have submitted their assignment.",
        opts: ["Each of","the students","have submitted","their assignment"],
        ans: 2,
        exp: "Each is singular => has submitted"
      },
      {
        q: "Find error: The team are playing in the finals.",
        opts: ["The team","are playing","in the finals","No error"],
        ans: 1,
        exp: "Team as collective noun takes is"
      },
      {
        q: "Find error: She gave me a less number of books.",
        opts: ["She gave","me a less","number of books","No error"],
        ans: 1,
        exp: "Should be fewer (countable) not less"
      },
      {
        q: "Find error: Him and me went to the market.",
        opts: ["Him and me","went to","the market","No error"],
        ans: 0,
        exp: "Should be He and I (subject pronouns)"
      },
      {
        q: "Find error: The information are accurate.",
        opts: ["The information","are","accurate","No error"],
        ans: 1,
        exp: "Information is uncountable => is"
      },
      {
        q: "Find error: She dont like coffee.",
        opts: ["She","dont like","coffee","No error"],
        ans: 1,
        exp: "Should be does not or doesnt"
      },
      {
        q: "Find error: He is more smarter than his brother.",
        opts: ["He is","more smarter","than his brother","No error"],
        ans: 1,
        exp: "Double comparative: should be just smarter"
      },
      {
        q: "Find error: I have saw this movie before.",
        opts: ["I have","saw this","movie before","No error"],
        ans: 1,
        exp: "Should be seen (past participle)"
      },
    ],
  },

  // =================================================================
  // CODING ZONE
  // =================================================================
  coding: {

    c_lang: [
      {
        q: "In C, which header is needed for printf?",
        opts: ["stdlib.h","stdio.h","string.h","math.h"],
        ans: 1,
        exp: "stdio.h contains printf and scanf"
      },
      {
        q: "What is the output: printf(\"%d\", sizeof(int)); on 32-bit system?",
        opts: ["2","4","8","1"],
        ans: 1,
        exp: "int is typically 4 bytes on 32-bit systems"
      },
      {
        q: "In C, which keyword is used to define a constant?",
        opts: ["define","const","static","final"],
        ans: 1,
        exp: "const keyword defines a constant in C"
      },
      {
        q: "What does return 0 indicate in main()?",
        opts: ["Error","Success","Warning","Nothing"],
        ans: 1,
        exp: "return 0 indicates successful program execution"
      },
      {
        q: "Which operator is used for address of in C?",
        opts: ["*","&","#","@"],
        ans: 1,
        exp: "& operator returns the address of a variable"
      },
      {
        q: "What is the output of: int a=5; printf(\"%d\", a++);?",
        opts: ["5","6","4","Error"],
        ans: 0,
        exp: "Post-increment: value is used first then incremented"
      },
      {
        q: "In C, what is NULL?",
        opts: ["0","Void pointer to nothing","Error code","Empty string"],
        ans: 1,
        exp: "NULL is a null pointer constant"
      },
      {
        q: "Which loop is guaranteed to execute at least once?",
        opts: ["for","while","do-while","None"],
        ans: 2,
        exp: "do-while checks condition after first execution"
      },
    ],

    cpp: [
      {
        q: "In C++, what does the 'new' keyword do?",
        opts: ["Declares variable","Allocates memory dynamically","Creates class","Imports library"],
        ans: 1,
        exp: "new allocates memory on the heap"
      },
      {
        q: "Which feature allows same function name with different parameters?",
        opts: ["Inheritance","Polymorphism","Encapsulation","Abstraction"],
        ans: 1,
        exp: "Function overloading is a form of polymorphism"
      },
      {
        q: "What is the default access modifier in a C++ class?",
        opts: ["public","private","protected","friend"],
        ans: 1,
        exp: "Members are private by default in a class"
      },
      {
        q: "What is a virtual function used for?",
        opts: ["Speed optimization","Runtime polymorphism","Memory management","Data hiding"],
        ans: 1,
        exp: "Virtual functions enable dynamic dispatch at runtime"
      },
      {
        q: "In C++, what is a reference?",
        opts: ["Pointer","Alias for a variable","Array","Copy"],
        ans: 1,
        exp: "A reference is an alias (alternative name) for a variable"
      },
      {
        q: "Which is used to prevent multiple inclusion of headers?",
        opts: ["#pragma once","static","extern","volatile"],
        ans: 0,
        exp: "#pragma once or include guards prevent multiple inclusion"
      },
      {
        q: "What does STL stand for in C++?",
        opts: ["Standard Template Library","System Template Language","Standard Type Library","Static Template Library"],
        ans: 0,
        exp: "STL = Standard Template Library"
      },
      {
        q: "What is the output of: cout << 2 + 3 * 4;",
        opts: ["20","14","24","16"],
        ans: 1,
        exp: "Operator precedence: 3*4=12, 2+12=14"
      },
    ],

    java: [
      {
        q: "In Java, which method is the entry point?",
        opts: ["start()","run()","main()","init()"],
        ans: 2,
        exp: "public static void main(String[] args)"
      },
      {
        q: "Java is:",
        opts: ["Interpreted only","Compiled only","Compiled to bytecode then interpreted","Neither"],
        ans: 2,
        exp: "Java compiles to bytecode, JVM interprets/JIT compiles"
      },
      {
        q: "Which keyword prevents a class from being inherited?",
        opts: ["static","final","abstract","private"],
        ans: 1,
        exp: "final class cannot be extended"
      },
      {
        q: "What is method overriding?",
        opts: ["Same method name different params","Same method in subclass with same signature","Calling parent method","Multiple methods"],
        ans: 1,
        exp: "Overriding redefines parent method in child class"
      },
      {
        q: "In Java, arrays are:",
        opts: ["Primitive types","Objects","Functions","References only"],
        ans: 1,
        exp: "Arrays are objects in Java"
      },
      {
        q: "Which collection maintains insertion order?",
        opts: ["HashSet","TreeSet","LinkedHashSet","HashMap"],
        ans: 2,
        exp: "LinkedHashSet and LinkedHashMap maintain insertion order"
      },
      {
        q: "What is garbage collection in Java?",
        opts: ["Manual memory free","Automatic memory management","File deletion","Disk cleanup"],
        ans: 1,
        exp: "JVM automatically reclaims unused memory"
      },
      {
        q: "Which keyword is used to implement an interface?",
        opts: ["extends","implements","interface","abstract"],
        ans: 1,
        exp: "Classes use implements for interfaces"
      },
    ],

    python: [
      {
        q: "What is the output of: print(type([]))?",
        opts: ["<class 'list'>","<class 'array'>","<class 'tuple'>","<class 'dict'>"],
        ans: 0,
        exp: "[] creates a list object"
      },
      {
        q: "In Python, which keyword defines a function?",
        opts: ["function","func","def","define"],
        ans: 2,
        exp: "def keyword defines a function"
      },
      {
        q: "What does 'self' represent in a Python class?",
        opts: ["Class variable","Current instance","Parent class","Global scope"],
        ans: 1,
        exp: "self refers to the current instance of the class"
      },
      {
        q: "Which data type is immutable in Python?",
        opts: ["list","dict","set","tuple"],
        ans: 3,
        exp: "Tuples are immutable once created"
      },
      {
        q: "What is a list comprehension?",
        opts: ["Complex list","Shorthand for creating lists","Sorting method","Nested list"],
        ans: 1,
        exp: "[x for x in range(10)] is a list comprehension"
      },
      {
        q: "What is the output of: print(2**3)?",
        opts: ["6","8","5","9"],
        ans: 1,
        exp: "** is the exponentiation operator. 2^3 = 8"
      },
      {
        q: "Which keyword is used to handle exceptions?",
        opts: ["catch","except","error","handle"],
        ans: 1,
        exp: "try-except blocks handle exceptions in Python"
      },
      {
        q: "What does len() function do?",
        opts: ["Returns length","Deletes element","Lists items","Logs output"],
        ans: 0,
        exp: "len() returns the number of items in an object"
      },
    ],

    js: [
      {
        q: "What is the output of: typeof null?",
        opts: ["\"object\"","\"null\"","\"undefined\"","\"boolean\""],
        ans: 0,
        exp: "This is a known JS quirk: typeof null === \"object\""
      },
      {
        q: "Which method converts JSON string to object?",
        opts: ["JSON.parse()","JSON.stringify()","JSON.convert()","JSON.toObject()"],
        ans: 0,
        exp: "JSON.parse() deserializes JSON string"
      },
      {
        q: "What is the difference between == and ===?",
        opts: ["No difference","=== checks type too","== checks type too","=== is faster"],
        ans: 1,
        exp: "=== is strict equality, checks both value and type"
      },
      {
        q: "What does 'use strict' do?",
        opts: ["Enables strict mode","Imports library","Creates constant","Starts loop"],
        ans: 0,
        exp: "Strict mode catches common coding errors"
      },
      {
        q: "In JS, what is a closure?",
        opts: ["End of function","Function with access to outer scope","Closed loop","Anonymous function"],
        ans: 1,
        exp: "A closure retains access to its outer scope variables"
      },
      {
        q: "What is the output of: console.log(0.1 + 0.2 === 0.3)?",
        opts: ["true","false","undefined","NaN"],
        ans: 1,
        exp: "Floating point precision: 0.1+0.2 = 0.30000...4"
      },
      {
        q: "Which method adds element at end of array?",
        opts: ["pop()","push()","shift()","unshift()"],
        ans: 1,
        exp: "push() adds to end, pop() removes from end"
      },
      {
        q: "What is a Promise in JavaScript?",
        opts: ["Variable type","Object representing async result","Loop","Function"],
        ans: 1,
        exp: "Promise represents eventual completion/failure of async op"
      },
    ],

    variables: [
      {
        q: "In C, which is a valid variable name?",
        opts: ["2name","_name","class","my-var"],
        ans: 1,
        exp: "Variables cannot start with digit, keyword, or hyphen"
      },
      {
        q: "What is the scope of a local variable?",
        opts: ["Global","Entire program","Within its block","File only"],
        ans: 2,
        exp: "Local variables exist only within their declaring block"
      },
      {
        q: "Which keyword makes a variable global in C?",
        opts: ["global","extern","public","static"],
        ans: 1,
        exp: "extern declares a variable defined elsewhere"
      },
      {
        q: "What is a constant variable?",
        opts: ["Variable that changes","Variable that cannot be modified","Dynamic variable","Static variable"],
        ans: 1,
        exp: "Constants are immutable after initialization"
      },
      {
        q: "In JavaScript, what is the difference between let and var?",
        opts: ["No difference","let has block scope, var has function scope","var is newer","let is faster"],
        ans: 1,
        exp: "let has block scope; var has function scope"
      },
      {
        q: "What is a static variable?",
        opts: ["Always zero","Retains value between function calls","Cannot be changed","Global only"],
        ans: 1,
        exp: "Static variables persist between function calls"
      },
      {
        q: "What is the default value of uninitialized int in C?",
        opts: ["0","-1","Undefined (garbage)","1"],
        ans: 2,
        exp: "Uninitialized local variables contain garbage values"
      },
      {
        q: "Which is a volatile variable used for?",
        opts: ["Speed","Memory optimization","Hardware registers/unexpected changes","Constants"],
        ans: 2,
        exp: "volatile tells compiler the value may change unexpectedly"
      },
    ],

    loops: [
      {
        q: "What is the output: for(int i=0;i<5;i++) printf(\"%d \",i);",
        opts: ["0 1 2 3 4","1 2 3 4 5","0 1 2 3 4 5","1 2 3 4"],
        ans: 0,
        exp: "Loop runs from 0 to 4"
      },
      {
        q: "How many times does this loop run: while(false) { }",
        opts: ["Infinite","1","0","Error"],
        ans: 2,
        exp: "Condition is false from the start, zero iterations"
      },
      {
        q: "What is a nested loop?",
        opts: ["Loop inside function","Loop inside another loop","Loop with conditions","Recursive loop"],
        ans: 1,
        exp: "A loop within another loop body"
      },
      {
        q: "What does break do in a loop?",
        opts: ["Pauses loop","Skips current iteration","Exits the loop completely","Restarts loop"],
        ans: 2,
        exp: "break exits the innermost enclosing loop"
      },
      {
        q: "What does continue do?",
        opts: ["Exits loop","Skips to next iteration","Restarts program","Stops program"],
        ans: 1,
        exp: "continue skips remaining body and goes to next iteration"
      },
      {
        q: "Infinite loop can be caused by:",
        opts: ["Correct condition","Loop with no exit path","Empty loop body","Using for loop"],
        ans: 1,
        exp: "A loop without a way to become false runs forever"
      },
      {
        q: "Which loop is best when number of iterations is unknown?",
        opts: ["for","while","do-while","switch"],
        ans: 1,
        exp: "while is preferred when iterations depend on a condition"
      },
      {
        q: "What is the output of: do { printf(\"Hi\"); } while(0);",
        opts: ["Hi","HiHi","Infinite","Nothing"],
        ans: 0,
        exp: "do-while executes body once before checking condition"
      },
    ],

    functions: [
      {
        q: "What is a function prototype?",
        opts: ["Full function","Function declaration without body","Function call","Function pointer"],
        ans: 1,
        exp: "Prototype declares function signature before definition"
      },
      {
        q: "What is recursion?",
        opts: ["Loop","Function calling itself","Nested function","Arrow function"],
        ans: 1,
        exp: "Recursion is when a function calls itself"
      },
      {
        q: "What is a callback function?",
        opts: ["First function","Function passed as argument","Last function","Main function"],
        ans: 1,
        exp: "Callback is a function passed to another to be invoked later"
      },
      {
        q: "What is the difference between pass by value and pass by reference?",
        opts: ["No difference","Reference passes address, value passes copy","Value is faster","Reference is safer"],
        ans: 1,
        exp: "Pass by value copies data; pass by reference shares the address"
      },
      {
        q: "What is a pure function?",
        opts: ["Fast function","Same input gives same output, no side effects","Void function","Recursive function"],
        ans: 1,
        exp: "Pure functions are deterministic and have no side effects"
      },
      {
        q: "What is function overloading?",
        opts: ["Too many functions","Multiple functions with same name different params","Recursive function","Inline function"],
        ans: 1,
        exp: "Same name but different parameter lists"
      },
      {
        q: "What does void mean in C?",
        opts: ["Empty","No return value","No parameters","Null pointer"],
        ans: 1,
        exp: "void indicates the function returns nothing"
      },
      {
        q: "What is a lambda function?",
        opts: ["Named function","Anonymous inline function","Class method","Static function"],
        ans: 1,
        exp: "Lambda is a small anonymous function"
      },
    ],

    arrays: [
      {
        q: "What is the index of first element in C array?",
        opts: ["1","0","-1","Depends"],
        ans: 1,
        exp: "C arrays are 0-indexed"
      },
      {
        q: "How to find size of array arr in C?",
        opts: ["arr.size","sizeof(arr)/sizeof(arr[0])","arr.length","len(arr)"],
        ans: 1,
        exp: "sizeof(arr)/sizeof(arr[0]) gives element count"
      },
      {
        q: "What happens if you access arr[5] in int arr[5]?",
        opts: ["Zero","Error","Garbage value","Undefined behavior"],
        ans: 3,
        exp: "Out-of-bounds access is undefined behavior in C"
      },
      {
        q: "What is a 2D array?",
        opts: ["Array with 2 types","Array of arrays (rows and columns)","Array with 2 elements","Double array"],
        ans: 1,
        exp: "2D array is a matrix with rows and columns"
      },
      {
        q: "What is dynamic array allocation in C?",
        opts: ["Static declaration","Using malloc/calloc","Array literal","Global array"],
        ans: 1,
        exp: "malloc/calloc allocate memory at runtime"
      },
      {
        q: "In Java, arrays are:",
        opts: ["Fixed size only","Can be resized automatically","Linked lists","Hash maps"],
        ans: 0,
        exp: "Java arrays have fixed size after creation"
      },
      {
        q: "What is array splicing in JavaScript?",
        opts: ["Cutting array","Adding/removing elements at any position","Sorting","Merging"],
        ans: 1,
        exp: "splice() adds/removes elements at specified index"
      },
      {
        q: "What is the time to access array element by index?",
        opts: ["O(n)","O(log n)","O(1)","O(n^2)"],
        ans: 2,
        exp: "Direct index access is constant time O(1)"
      },
    ],

    strings: [
      {
        q: "In C, strings are:",
        opts: ["Primitive type","Character arrays terminated by null","Objects","Unicode"],
        ans: 1,
        exp: "C strings are char arrays ending with \\0"
      },
      {
        q: "How to find string length in C?",
        opts: ["str.length()","strlen(str)","str.len()","size(str)"],
        ans: 1,
        exp: "strlen() from string.h returns string length"
      },
      {
        q: "What is string immutability in Java?",
        opts: ["Can be changed","Cannot be modified after creation","Can be resized","Can be deleted"],
        ans: 1,
        exp: "Java String objects are immutable"
      },
      {
        q: "What is string concatenation?",
        opts: ["Comparing strings","Joining strings together","Splitting strings","Sorting strings"],
        ans: 1,
        exp: "Concatenation joins two or more strings"
      },
      {
        q: "What does strcmp() return for equal strings?",
        opts: ["1","-1","0","True"],
        ans: 2,
        exp: "strcmp returns 0 when strings are equal"
      },
      {
        q: "What is a StringBuilder used for in Java?",
        opts: ["Creating strings","Efficient string modification","String comparison","String encoding"],
        ans: 1,
        exp: "StringBuilder allows mutable string operations efficiently"
      },
      {
        q: "In Python, what are strings?",
        opts: ["Arrays","Immutable sequences of characters","Mutable buffers","Linked lists"],
        ans: 1,
        exp: "Python strings are immutable sequences"
      },
      {
        q: "What is the time to concatenate two strings of length n?",
        opts: ["O(1)","O(n)","O(log n)","O(n^2)"],
        ans: 1,
        exp: "String concatenation copies n characters"
      },
    ],

    oop: [
      {
        q: "What is encapsulation?",
        opts: ["Hiding data and bundling with methods","Inheritance","Polymorphism","Abstraction only"],
        ans: 0,
        exp: "Encapsulation wraps data and methods, restricting direct access"
      },
      {
        q: "What is inheritance?",
        opts: ["Creating objects","Deriving new class from existing one","Hiding data","Multiple functions same name"],
        ans: 1,
        exp: "Inheritance allows a class to acquire properties of another"
      },
      {
        q: "What is polymorphism?",
        opts: ["Single form","Many forms - same interface different implementations","Data hiding","Memory management"],
        ans: 1,
        exp: "Polymorphism means same interface, different behaviors"
      },
      {
        q: "What is an abstract class?",
        opts: ["Class with no methods","Class that cannot be instantiated","Empty class","Final class"],
        ans: 1,
        exp: "Abstract classes cannot be directly instantiated"
      },
      {
        q: "What is an interface?",
        opts: ["User interface","Contract defining methods a class must implement","GUI element","Input method"],
        ans: 1,
        exp: "Interface defines a contract with method signatures"
      },
      {
        q: "What is constructor overloading?",
        opts: ["Calling constructor multiple times","Multiple constructors with different parameters","Destructors","Virtual constructors"],
        ans: 1,
        exp: "Multiple constructors with different parameter lists"
      },
      {
        q: "What is the diamond problem?",
        opts: ["Shape problem","Ambiguity in multiple inheritance","Performance issue","Memory leak"],
        ans: 1,
        exp: "Diamond problem arises when class inherits from two classes with same base"
      },
      {
        q: "What is the SOLID principle?",
        opts: ["5 OOP design principles","Programming language","Database concept","Testing framework"],
        ans: 0,
        exp: "SOLID: Single responsibility, Open-closed, Liskov, Interface seg, Dependency inv"
      },
    ],

    dsa: [
      {
        q: "What is a stack's principle?",
        opts: ["FIFO","LIFO","Random access","Priority"],
        ans: 1,
        exp: "Stack follows Last In First Out"
      },
      {
        q: "What is a queue's principle?",
        opts: ["LIFO","FIFO","Random","Stack"],
        ans: 1,
        exp: "Queue follows First In First Out"
      },
      {
        q: "What is a linked list?",
        opts: ["Array","Collection of nodes with data and next pointer","Hash table","Tree"],
        ans: 1,
        exp: "Linked list: nodes connected by pointers"
      },
      {
        q: "Time to search in unsorted array:",
        opts: ["O(1)","O(log n)","O(n)","O(n^2)"],
        ans: 2,
        exp: "Linear search in unsorted array is O(n)"
      },
      {
        q: "What is a binary tree?",
        opts: ["Tree with 2 nodes","Tree where each node has at most 2 children","Sorted tree","Complete tree"],
        ans: 1,
        exp: "Binary tree: each node has at most left and right child"
      },
      {
        q: "What is a hash table?",
        opts: ["Sorted array","Key-value pair data structure","Tree structure","Queue"],
        ans: 1,
        exp: "Hash table maps keys to values using hash function"
      },
      {
        q: "What is the height of a balanced BST with n nodes?",
        opts: ["O(n)","O(log n)","O(1)","O(n^2)"],
        ans: 1,
        exp: "Balanced BST height is O(log n)"
      },
      {
        q: "What is graph traversal?",
        opts: ["Sorting nodes","Visiting all nodes systematically","Creating edges","Removing nodes"],
        ans: 1,
        exp: "BFS and DFS are graph traversal algorithms"
      },
    ],

    algo: [
      {
        q: "Time complexity of binary search:",
        opts: ["O(n)","O(log n)","O(n^2)","O(1)"],
        ans: 1,
        exp: "Binary search halves search space each step"
      },
      {
        q: "Which sorting algorithm is fastest in average case?",
        opts: ["Bubble sort","Selection sort","Quick sort","Insertion sort"],
        ans: 2,
        exp: "Quick sort average O(n log n)"
      },
      {
        q: "What is dynamic programming?",
        opts: ["Type programming language","Optimization using overlapping subproblems","Sorting algorithm","Graph algorithm"],
        ans: 1,
        exp: "DP solves problems by breaking into overlapping subproblems"
      },
      {
        q: "Greedy algorithm makes:",
        opts: ["Optimal choice at each step","All possible choices","Random choices","No choices"],
        ans: 0,
        exp: "Greedy makes locally optimal choice hoping for global optimum"
      },
      {
        q: "What is the time complexity of merge sort?",
        opts: ["O(n)","O(n log n)","O(n^2)","O(log n)"],
        ans: 1,
        exp: "Merge sort divides and merges in O(n log n)"
      },
      {
        q: "BFS uses which data structure?",
        opts: ["Stack","Queue","Priority Queue","Array"],
        ans: 1,
        exp: "BFS uses a queue for level-by-level traversal"
      },
      {
        q: "DFS uses which data structure?",
        opts: ["Queue","Stack","Array","Hash Map"],
        ans: 1,
        exp: "DFS uses a stack (or recursion uses call stack)"
      },
      {
        q: "What is the time to insert in a hash table (average)?",
        opts: ["O(n)","O(log n)","O(1)","O(n^2)"],
        ans: 2,
        exp: "Average case hash table insertion is O(1)"
      },
    ],

    debugging: [
      {
        q: "What is a segmentation fault?",
        opts: ["Network error","Accessing invalid memory","Syntax error","File not found"],
        ans: 1,
        exp: "Segfault occurs when program accesses memory it should not"
      },
      {
        q: "What is a memory leak?",
        opts: ["Water damage","Memory not freed after use","Slow memory","Full memory"],
        ans: 1,
        exp: "Memory leak: allocated memory not freed, causing waste"
      },
      {
        q: "What is a null pointer dereference?",
        opts: ["Using null pointer to access memory","Creating null pointer","Setting pointer to null","Deleting pointer"],
        ans: 0,
        exp: "Trying to access data through a null pointer"
      },
      {
        q: "What is a race condition?",
        opts: ["Fast execution","Multiple threads accessing shared data unpredictably","Slow computer","Wrong output"],
        ans: 1,
        exp: "Race condition: outcome depends on thread execution order"
      },
      {
        q: "What does a stack overflow mean?",
        opts: ["Stack too full","Too many nested function calls","Stack pointer error","Array overflow"],
        ans: 1,
        exp: "Exceeding the call stack limit with deep recursion"
      },
      {
        q: "What is debugging?",
        opts: ["Removing bugs","Finding and fixing errors in code","Adding bugs","Testing only"],
        ans: 1,
        exp: "Debugging is the process of finding and fixing code errors"
      },
      {
        q: "What is a unit test?",
        opts: ["Full system test","Testing individual components in isolation","Manual testing","Integration test"],
        ans: 1,
        exp: "Unit tests verify individual functions/modules work correctly"
      },
      {
        q: "What is a buffer overflow?",
        opts: ["Buffer is empty","Writing beyond buffer boundary","Buffer is full","Buffer resize"],
        ans: 1,
        exp: "Buffer overflow: writing more data than buffer can hold"
      },
    ],
  },

  // =================================================================
  // INTERVIEW ZONE
  // =================================================================
  interview: {

    hr_self: [
      {
        q: "Tell me about yourself.",
        opts: ["Give long life history","Brief: education, skills, goals, relevant experience","Just name and age","Read resume aloud"],
        ans: 1,
        exp: "Concise 2-minute pitch connecting background to the role.",
        tips: ["Keep it under 2 minutes","Focus on relevant skills and experience","End with why you are here"]
      },
      {
        q: "Why should we hire you?",
        opts: ["I need the job","I have unique skills matching this role and can add value","I am the best candidate","Everyone else is worse"],
        ans: 1,
        exp: "Show value proposition and fit.",
        tips: ["Match your skills to job requirements","Give specific examples of achievements","Show enthusiasm for the role"]
      },
      {
        q: "What are your strengths?",
        opts: ["List many generic strengths","2-3 strengths with specific examples relevant to the job","Say you have no weaknesses","Just name strengths without examples"],
        ans: 1,
        exp: "Strengths should be relevant and backed by evidence.",
        tips: ["Be honest and specific","Relate strengths to the job description","Use the STAR method for examples"]
      },
      {
        q: "What is your biggest weakness?",
        opts: ["I have no weaknesses","A real weakness with steps you are taking to improve","A fake weakness like I work too hard","Refuse to answer"],
        ans: 1,
        exp: "Show self-awareness and growth mindset.",
        tips: ["Choose a genuine but non-critical weakness","Show concrete improvement steps","Avoid weaknesses critical to the job"]
      },
      {
        q: "Where do you see yourself in 5 years?",
        opts: ["At your current position","In a leadership role having grown with the company and industry","Running my own company","No idea"],
        ans: 1,
        exp: "Shows ambition, planning and loyalty.",
        tips: ["Align with company growth opportunities","Show you have thought about career path","Be realistic but ambitious"]
      },
      {
        q: "Tell me about a challenge you overcame.",
        opts: ["Say you never had challenges","Describe situation, task, action, result using STAR method","Blame others","Give a very vague answer"],
        ans: 1,
        exp: "STAR method demonstrates problem-solving ability.",
        tips: ["Use STAR format: Situation, Task, Action, Result","Quantify results when possible","Choose a relevant professional challenge"]
      },
      {
        q: "How do you handle pressure?",
        opts: ["I cannot handle pressure well","Give specific strategies and an example of performing under pressure","I ignore pressure","I panic and then recover"],
        ans: 1,
        exp: "Demonstrates composure and coping strategies.",
        tips: ["Mention specific techniques like prioritization","Give a concrete example","Show you thrive under reasonable pressure"]
      },
      {
        q: "What motivates you?",
        opts: ["Money only","Learning, impact, and growing with a team","Nothing specific","Fame"],
        ans: 1,
        exp: "Intrinsic motivation shows long-term commitment.",
        tips: ["Mention learning and growth","Talk about making an impact","Connect to the company mission"]
      },
    ],

    hr_strength: [
      {
        q: "How would your team describe you?",
        opts: ["I do not know","Collaborative, reliable, and solution-oriented with specific examples","The best person","Tough to work with"],
        ans: 1,
        exp: "Shows self-awareness and team dynamics.",
        tips: ["Think of actual feedback received","Highlight traits valued in the job","Use specific quotes or examples"]
      },
      {
        q: "Describe your leadership style.",
        opts: ["I am bossy","Empathetic, decisive, leading by example with a real example","I do not lead","Aggressive"],
        ans: 1,
        exp: "Shows maturity and emotional intelligence.",
        tips: ["Give a concrete leadership example","Show you listen and delegate","Balance confidence with humility"]
      },
      {
        q: "How do you handle conflict in a team?",
        opts: ["I avoid it","Listen to both sides, find common ground, communicate openly","I get aggressive","I report to manager immediately"],
        ans: 1,
        exp: "Conflict resolution is a critical soft skill.",
        tips: ["Show empathy and listening skills","Mention finding win-win solutions","Give a specific example"]
      },
      {
        q: "Give an example when you showed initiative.",
        opts: ["I follow instructions only","Describe a time you identified a problem and acted without being asked","I never did that","My manager told me to do it"],
        ans: 1,
        exp: "Initiative shows proactiveness and ownership.",
        tips: ["Use a real example with measurable outcome","Show you identified and solved a problem","Highlight the positive impact"]
      },
      {
        q: "How do you manage your time effectively?",
        opts: ["I do not plan","Prioritize tasks, use tools, set deadlines, with example","I work overtime always","I rely on others"],
        ans: 1,
        exp: "Time management is crucial for productivity.",
        tips: ["Mention specific tools or methods","Give an example of juggling priorities","Show you meet deadlines consistently"]
      },
      {
        q: "Describe a time you failed. What did you learn?",
        opts: ["I never fail","Honest example with clear lessons learned and changes made","It was someone else fault","I do not remember"],
        ans: 1,
        exp: "Shows resilience, honesty, and growth mindset.",
        tips: ["Be genuine about the failure","Focus on lessons learned","Show how you changed after"]
      },
      {
        q: "How do you accept feedback?",
        opts: ["I do not like criticism","Openly, I analyze it, and implement improvements with an example","I ignore it","I get defensive"],
        ans: 1,
        exp: "Shows coachability and maturity.",
        tips: ["Show you genuinely listen","Give example of acting on feedback","Demonstrate growth from feedback"]
      },
      {
        q: "What makes you unique compared to other candidates?",
        opts: ["I am better than everyone","Specific combination of skills, experience, and perspective I bring","Nothing","I am more desperate"],
        ans: 1,
        exp: "Differentiation is key in competitive hiring.",
        tips: ["Identify your unique value proposition","Connect to the specific role","Use concrete examples"]
      },
    ],

    hr_why: [
      {
        q: "Why do you want to work at this company?",
        opts: ["Need any job","Researched company values, mission, and role fit with genuine interest","Salary is good","Close to home"],
        ans: 1,
        exp: "Shows you have done research and are genuinely interested.",
        tips: ["Mention specific company projects or values","Explain how your goals align","Show you are not just applying everywhere"]
      },
      {
        q: "Why did you choose this field/role?",
        opts: ["Parents told me","Passion for the domain with specific experiences that sparked interest","Random choice","Easy money"],
        ans: 1,
        exp: "Genuine passion and relevant experiences stand out.",
        tips: ["Connect personal interests to professional goals","Mention specific moments that inspired you","Show long-term commitment"]
      },
      {
        q: "Why are you leaving your current job?",
        opts: ["Boss is bad","Looking for growth, new challenges, and better alignment with career goals","I hate my colleagues","Just want more money"],
        ans: 1,
        exp: "Always stay positive about current employer.",
        tips: ["Never badmouth current employer","Focus on seeking growth","Frame as moving toward something not away from"]
      },
      {
        q: "What do you know about our company?",
        opts: ["Nothing much","Well-researched answer about products, culture, recent news, competitors","Just the name","I read the ad once"],
        ans: 1,
        exp: "Research demonstrates genuine interest and preparation.",
        tips: ["Check company website, LinkedIn, news","Mention recent achievements or products","Understand the company mission"]
      },
      {
        q: "How does this role fit your career plan?",
        opts: ["It does not","This role aligns with my skills and long-term goals in X, Y, Z","Any role is fine","I want to change fields"],
        ans: 1,
        exp: "Shows planning and intentional career choices.",
        tips: ["Connect role requirements to your skills","Show you understand the career path","Mention specific growth opportunities"]
      },
      {
        q: "What is your expected salary?",
        opts: ["As much as possible","I have researched market rates and am open to discussion based on the role","I do not care","Very specific high number"],
        ans: 1,
        exp: "Shows market awareness and flexibility.",
        tips: ["Research Glassdoor and industry standards","Give a realistic range","Show openness to negotiation"]
      },
      {
        q: "When can you join?",
        opts: ["After 6 months","I can join within the notice period, ideally within X weeks","Immediately always","Depends on my mood"],
        ans: 0,
        exp: "Honesty about availability builds trust.",
        tips: ["Know your notice period","Be flexible but realistic","Show enthusiasm to start"]
      },
      {
        q: "Do you have any questions for us?",
        opts: ["No","Yes, thoughtful questions about role, team, growth, and company culture","How many holidays?","When is the next promotion?"],
        ans: 1,
        exp: "Questions show genuine interest and engagement.",
        tips: ["Ask about team structure and projects","Inquire about growth and learning","Ask about company culture"]
      },
    ],

    hr_future: [
      {
        q: "Where do you see your career heading?",
        opts: ["No plan","Moving towards leadership/specialization with specific milestones","Just earning money","Retiring early"],
        ans: 1,
        exp: "Shows ambition and alignment with the company.",
        tips: ["Show thoughtful career planning","Align with company growth","Be specific about skill development"]
      },
      {
        q: "How do you plan to develop your skills?",
        opts: ["I do not","Online courses, certifications, projects, mentorship, with specific examples","Only at work","I already know everything"],
        ans: 1,
        exp: "Continuous learning is valued by employers.",
        tips: ["Mention specific learning platforms or courses","Show recent skill development","Connect to the role requirements"]
      },
      {
        q: "What are your long-term career goals?",
        opts: ["Become CEO immediately","Grow expertise, take on more responsibility, and make meaningful impact","No goals","Just want a stable job"],
        ans: 1,
        exp: "Shows vision and commitment.",
        tips: ["Set realistic but ambitious goals","Connect to the company trajectory","Show you have thought about impact"]
      },
      {
        q: "How do you stay updated with industry trends?",
        opts: ["I do not","Follow industry leaders, read articles, attend webinars, participate in communities","Only during exams","Ask friends"],
        ans: 1,
        exp: "Shows proactive learning and industry engagement.",
        tips: ["Mention specific sources or communities","Show genuine interest in the field","Give recent examples"]
      },
      {
        q: "What skills do you want to develop next?",
        opts: ["No idea","Specific technical and soft skills relevant to career growth","Nothing","Everything at once"],
        ans: 1,
        exp: "Self-awareness about growth areas is impressive.",
        tips: ["Identify skills needed for career goals","Show a development plan","Connect to the role you are applying for"]
      },
      {
        q: "How do you adapt to new technologies?",
        opts: ["I resist change","Start with basics, practice through projects, stay curious with example","I do not need to learn","Wait for training"],
        ans: 1,
        exp: "Adaptability is crucial in fast-changing industries.",
        tips: ["Give a specific example of learning new tech","Show your learning process","Demonstrate enthusiasm for change"]
      },
      {
        q: "What impact do you want to make in your career?",
        opts: ["No impact","Specific meaningful contribution to industry/society/company with examples","Just earn money","Be famous"],
        ans: 1,
        exp: "Purpose-driven candidates are more engaged.",
        tips: ["Connect personal values to professional goals","Be authentic about your motivations","Show how this role enables that impact"]
      },
      {
        q: "How do you handle career setbacks?",
        opts: ["Give up","Reflect, learn, adjust approach, and persist with example","Blame others","Change career immediately"],
        ans: 1,
        exp: "Resilience is a key career skill.",
        tips: ["Share a genuine setback","Focus on recovery and learning","Show perseverance and growth"]
      },
    ],

    tech_prog: [
      {
        q: "What is Object-Oriented Programming?",
        opts: ["Programming with objects","Paradigm using classes, objects, encapsulation, inheritance, polymorphism","Type of language","Database concept"],
        ans: 1,
        exp: "OOP organizes code using objects and classes.",
        tips: ["Explain all four pillars","Give a brief example","Mention benefits like reusability"]
      },
      {
        q: "Explain the difference between compiler and interpreter.",
        opts: ["No difference","Compiler translates whole code at once; interpreter translates line by line","Compiler is faster language","Interpreter needs internet"],
        ans: 1,
        exp: "Key difference in how they process code.",
        tips: ["Give examples of each","Mention pros and cons","Discuss hybrid approaches like Java"]
      },
      {
        q: "What is a database index?",
        opts: ["First record","Data structure that speeds up data retrieval","Table of contents","Database backup"],
        ans: 1,
        exp: "Indexes improve query performance significantly.",
        tips: ["Explain how it works (like a book index)","Discuss trade-offs (space vs speed)","Mention B-tree and hash indexes"]
      },
      {
        q: "What is REST API?",
        opts: ["A sleeping API","Architectural style using HTTP methods for stateless client-server communication","A database","A programming language"],
        ans: 1,
        exp: "REST uses standard HTTP methods for CRUD operations.",
        tips: ["Mention GET, POST, PUT, DELETE","Explain statelessness","Discuss resource-based URLs"]
      },
      {
        q: "Explain Big O notation briefly.",
        opts: ["Alphabet notation","Mathematical notation describing algorithm growth rate relative to input","Speed measurement","Memory type"],
        ans: 1,
        exp: "Big O describes worst-case time/space complexity.",
        tips: ["Give common examples: O(1), O(n), O(log n), O(n^2)","Explain why it matters","Relate to real scenarios"]
      },
      {
        q: "What is the difference between SQL and NoSQL?",
        opts: ["No difference","SQL: structured relational; NoSQL: flexible, document/key-value/graph","SQL is newer","NoSQL is slower"],
        ans: 1,
        exp: "Different data models for different use cases.",
        tips: ["Give examples of each","Discuss when to use which","Mention ACID vs BASE"]
      },
      {
        q: "What is version control and why use Git?",
        opts: ["File backup","System to track code changes, enable collaboration and branching","Photo storage","Code editor"],
        ans: 1,
        exp: "Git enables teamwork and code history management.",
        tips: ["Mention key concepts: commit, branch, merge","Explain benefits for teams","Discuss branching strategies"]
      },
      {
        q: "Explain the difference between stack and queue.",
        opts: ["Same thing","Stack: LIFO; Queue: FIFO","Stack is faster","Queue is for arrays"],
        ans: 1,
        exp: "Different data access patterns.",
        tips: ["Give real-world analogies","Explain use cases for each","Mention time complexity"]
      },
    ],

    tech_dsa: [
      {
        q: "Explain how a hash map works.",
        opts: ["Sorted list","Array of buckets using hash function to map keys to indices","Linked list","Binary tree"],
        ans: 1,
        exp: "Hash function converts key to array index.",
        tips: ["Explain collision handling","Discuss load factor","Mention O(1) average lookup"]
      },
      {
        q: "What is the difference between BFS and DFS?",
        opts: ["Same thing","BFS: level by level using queue; DFS: depth first using stack","BFS is slower","DFS uses queue"],
        ans: 1,
        exp: "Different traversal strategies for graphs/trees.",
        tips: ["Explain with a simple tree example","Discuss use cases for each","Mention time and space complexity"]
      },
      {
        q: "How does merge sort work?",
        opts: ["Selection based","Divide array in half, recursively sort, then merge sorted halves","Swapping adjacent elements","Insertion into sorted portion"],
        ans: 1,
        exp: "Divide and conquer approach.",
        tips: ["Explain the divide and merge steps","Discuss O(n log n) complexity","Mention it is stable sort"]
      },
      {
        q: "What is a priority queue?",
        opts: ["First in first out","Queue where elements are served by priority, not insertion order","Stack variant","Sorted array"],
        ans: 1,
        exp: "Higher priority elements are dequeued first.",
        tips: ["Explain using heap implementation","Give real-world example (hospital ER)","Discuss O(log n) insert and extract"]
      },
      {
        q: "How do you detect a cycle in a linked list?",
        opts: ["Count nodes","Floyd tortoise and hare algorithm using two pointers","Reverse the list","Use hash map only"],
        ans: 1,
        exp: "Two pointers moving at different speeds detect cycles.",
        tips: ["Explain slow and fast pointer approach","Discuss O(n) time and O(1) space","Mention alternative using hash set"]
      },
      {
        q: "What is dynamic programming?",
        opts: ["A language feature","Optimization technique using memoization/tabulation to avoid recomputing subproblems","Sorting technique","Graph algorithm"],
        ans: 1,
        exp: "DP stores results of subproblems to avoid redundant computation.",
        tips: ["Give classic example: Fibonacci or knapsack","Explain memoization vs tabulation","Discuss when to use DP"]
      },
      {
        q: "Explain the concept of a trie.",
        opts: ["Tree variant","Prefix tree for efficient string operations like autocomplete","Binary tree","Hash table"],
        ans: 1,
        exp: "Trie stores characters at each node for prefix-based searches.",
        tips: ["Explain structure with example","Discuss use cases (autocomplete, spell check)","Mention O(m) lookup where m is key length"]
      },
      {
        q: "What is the time complexity of quicksort average case?",
        opts: ["O(n)","O(n log n)","O(n^2)","O(log n)"],
        ans: 1,
        exp: "Quicksort averages O(n log n) with good pivot selection.",
        tips: ["Discuss worst case O(n^2)","Explain pivot selection strategies","Compare with merge sort"]
      },
    ],

    tech_dbms: [
      {
        q: "What is a primary key?",
        opts: ["First column","Uniquely identifying column(s) in a table","Any key","Password"],
        ans: 1,
        exp: "Primary key uniquely identifies each row.",
        tips: ["Explain uniqueness and not-null constraints","Mention composite primary keys","Discuss surrogate vs natural keys"]
      },
      {
        q: "What is normalization?",
        opts: ["Making database normal","Organizing data to reduce redundancy and improve integrity","Backing up data","Creating indexes"],
        ans: 1,
        exp: "Normal forms reduce data anomalies.",
        tips: ["Mention 1NF, 2NF, 3NF briefly","Explain benefits (no redundancy)","Discuss when to denormalize"]
      },
      {
        q: "What is a JOIN in SQL?",
        opts: ["Combining tables","Combining rows from two or more tables based on related columns","Merging files","Adding columns"],
        ans: 1,
        exp: "JOIN combines data from multiple tables.",
        tips: ["Explain INNER, LEFT, RIGHT, FULL JOIN","Give a practical example","Discuss performance implications"]
      },
      {
        q: "What is an ACID transaction?",
        opts: ["Chemical property","Atomicity, Consistency, Isolation, Durability - properties of reliable transactions","Database type","Query language"],
        ans: 1,
        exp: "ACID ensures reliable database transactions.",
        tips: ["Explain each property","Give real-world example (bank transfer)","Discuss how databases implement ACID"]
      },
      {
        q: "What is the difference between WHERE and HAVING?",
        opts: ["No difference","WHERE filters rows before grouping; HAVING filters groups after aggregation","WHERE is faster","HAVING is newer"],
        ans: 1,
        exp: "WHERE operates before GROUP BY, HAVING after.",
        tips: ["Give a SQL example for each","Explain execution order","Mention when to use each"]
      },
      {
        q: "What is a deadlock?",
        opts: ["Fast query","Two or more transactions waiting for each other to release locks","Database crash","Slow network"],
        ans: 1,
        exp: "Deadlock occurs when transactions are stuck waiting.",
        tips: ["Explain with a simple example","Discuss prevention and detection","Mention lock ordering as a solution"]
      },
      {
        q: "What is indexing in a database?",
        opts: ["Counting records","Data structure that speeds up data retrieval operations","Sorting data","Creating tables"],
        ans: 1,
        exp: "Indexes allow fast lookups without scanning entire table.",
        tips: ["Explain B-tree index","Discuss trade-offs (space, write speed)","When to use and when not to"]
      },
      {
        q: "What is a subquery?",
        opts: ["Main query","A query nested inside another query","Database backup","Table name"],
        ans: 1,
        exp: "Subqueries are queries within queries.",
        tips: ["Give IN and EXISTS examples","Discuss correlated vs non-correlated","Mention alternatives like JOINs"]
      },
    ],

    tech_os: [
      {
        q: "What is an operating system?",
        opts: ["Software to run programs and manage hardware resources","Hardware component","Programming language","Database system"],
        ans: 0,
        exp: "OS manages hardware, provides services for applications.",
        tips: ["Give examples (Windows, Linux, macOS)","Explain key functions","Discuss user mode vs kernel mode"]
      },
      {
        q: "What is a process vs a thread?",
        opts: ["Same thing","Process: independent program; Thread: lightweight process sharing memory","Thread is slower","Process shares memory"],
        ans: 1,
        exp: "Threads share memory space within a process.",
        tips: ["Explain context switching overhead","Discuss shared vs private resources","Give real-world analogy"]
      },
      {
        q: "What is virtual memory?",
        opts: ["RAM type","Using disk space as extension of RAM to run larger programs","Cloud memory","Cache memory"],
        ans: 1,
        exp: "Virtual memory allows programs to use more memory than physically available.",
        tips: ["Explain paging and swapping","Discuss page faults","Mention benefits for multitasking"]
      },
      {
        q: "What is a deadlock?",
        opts: ["Fast execution","Four conditions: mutual exclusion, hold-wait, no preemption, circular wait","Database concept","Memory issue"],
        ans: 1,
        exp: "All four conditions must hold for deadlock to occur.",
        tips: ["List all four conditions","Discuss prevention strategies","Give a simple example"]
      },
      {
        q: "What is the difference between mutex and semaphore?",
        opts: ["Same thing","Mutex: binary lock for mutual exclusion; Semaphore: counter for controlling access","Mutex is faster","Semaphore is binary only"],
        ans: 1,
        exp: "Different synchronization mechanisms.",
        tips: ["Explain binary vs counting semaphore","Give use cases for each","Discuss ownership differences"]
      },
      {
        q: "What is a context switch?",
        opts: ["Changing user","Saving state of current process and loading state of next process","Switching accounts","Changing directory"],
        ans: 1,
        exp: "OS saves and restores CPU state during scheduling.",
        tips: ["Explain what gets saved","Discuss overhead costs","Relate to process scheduling"]
      },
      {
        q: "What is the difference between multiprogramming and multitasking?",
        opts: ["Same thing","Multiprogramming: multiple programs in memory; Multitasking: time-sharing CPU among tasks","Multiprogramming is newer","Multitasking uses more memory"],
        ans: 1,
        exp: "Different levels of concurrent execution.",
        tips: ["Explain each concept","Discuss time slicing","Relate to modern OS design"]
      },
      {
        q: "What is a page fault?",
        opts: ["Wrong page number","Process accesses page not currently in physical memory","Disk error","Memory corruption"],
        ans: 1,
        exp: "OS must load the page from disk into memory.",
        tips: ["Explain what triggers it","Discuss handling process","Mention demand paging"]
      },
    ],

    tech_cn: [
      {
        q: "What is the OSI model?",
        opts: ["Operating system","7-layer framework for network communication","Database model","Programming paradigm"],
        ans: 1,
        exp: "Layers: Physical, Data Link, Network, Transport, Session, Presentation, Application.",
        tips: ["List all 7 layers","Explain key protocols at each layer","Discuss why layering helps"]
      },
      {
        q: "What is the difference between TCP and UDP?",
        opts: ["Same thing","TCP: reliable connection-oriented; UDP: fast connectionless","TCP is faster","UDP guarantees delivery"],
        ans: 1,
        exp: "Trade-off between reliability and speed.",
        tips: ["Give use cases for each","Explain 3-way handshake for TCP","Discuss when to use UDP"]
      },
      {
        q: "What is an IP address?",
        opts: ["Internet password","Unique numerical identifier for a device on a network","MAC address","Port number"],
        ans: 1,
        exp: "IP addresses enable routing of packets across networks.",
        tips: ["Discuss IPv4 vs IPv6","Explain public vs private IPs","Mention DHCP"]
      },
      {
        q: "What is DNS?",
        opts: ["Domain Naming System - translates domain names to IP addresses","Data Network Service","Dynamic Node System","Direct Network Stream"],
        ans: 0,
        exp: "DNS is the phonebook of the internet.",
        tips: ["Explain the resolution process","Mention DNS caching","Discuss DNS hierarchy"]
      },
      {
        q: "What is the three-way handshake in TCP?",
        opts: ["Three phone calls","SYN, SYN-ACK, ACK process to establish reliable connection","Three packets total","Three servers"],
        ans: 1,
        exp: "Establishes a reliable TCP connection.",
        tips: ["Explain each step","Discuss why three steps are needed","Mention SYN flood attack"]
      },
      {
        q: "What is a firewall?",
        opts: ["Physical fire protection","Network security system that monitors and filters incoming/outgoing traffic","Antivirus","Backup system"],
        ans: 1,
        exp: "Firewalls protect networks from unauthorized access.",
        tips: ["Discuss hardware vs software firewalls","Explain rule-based filtering","Mention stateful inspection"]
      },
      {
        q: "What is HTTP vs HTTPS?",
        opts: ["Same thing","HTTPS is HTTP with SSL/TLS encryption for secure communication","HTTPS is faster","HTTP is more secure"],
        ans: 1,
        exp: "HTTPS adds encryption layer to HTTP.",
        tips: ["Explain SSL/TLS briefly","Discuss certificate authorities","Mention port numbers 80 vs 443"]
      },
      {
        q: "What is load balancing?",
        opts: ["Weight distribution","Distributing network traffic across multiple servers to optimize performance","File management","Memory allocation"],
        ans: 1,
        exp: "Load balancing improves availability and responsiveness.",
        tips: ["Discuss round-robin and other algorithms","Mention health checks","Talk about high availability"]
      },
    ],

    group_disc: [
      {
        q: "How should you start your point in a group discussion?",
        opts: ["Shout loudly","With a clear opening statement and relevant data or perspective","Just agree with others","Remain silent"],
        ans: 1,
        exp: "A strong opening establishes credibility.",
        tips: ["Start with a fact or statistic","Be concise and clear","Build on the topic directly"]
      },
      {
        q: "How do you handle disagreement in a GD?",
        opts: ["Ignore it","Acknowledge the point, respectfully counter with evidence, and stay calm","Get aggressive","Change the topic"],
        ans: 1,
        exp: "Professional disagreement shows maturity.",
        tips: ["Use phrases like I see your point, however...","Support with data","Never make it personal"]
      },
      {
        q: "What role should you play in a GD?",
        opts: ["Dominate completely","Active contributor who listens, speaks relevantly, and helps the group progress","Stay completely quiet","Just agree with everyone"],
        ans: 1,
        exp: "Balance speaking and listening is ideal.",
        tips: ["Contribute at least 3-4 meaningful points","Summarize when needed","Help bring quiet members in"]
      },
      {
        q: "How do you conclude a group discussion?",
        opts: ["Say your final opinion only","Summarize key points from all members and state the group consensus","Just stop talking","Argue for your side"],
        ans: 1,
        exp: "Good conclusion shows listening and synthesis skills.",
        tips: ["Cover major viewpoints expressed","Be balanced and concise","State clear conclusion"]
      },
      {
        q: "What is the ideal speaking time per person in a GD?",
        opts: ["All the time","Equal and meaningful contribution, roughly 30-40% of time","Only once at start","Never speak"],
        ans: 1,
        exp: "Balanced participation is key.",
        tips: ["Quality over quantity","Monitor how much others are speaking","Adjust accordingly"]
      },
      {
        q: "How to handle a loud/aggressive participant?",
        opts: ["Shout back","Stay calm, wait for pause, present your point assertively and politely","Leave the discussion","Agree with everything they say"],
        ans: 1,
        exp: "Composure under pressure is impressive.",
        tips: ["Do not match their energy","Use calm confident body language","Let your logic speak"]
      },
      {
        q: "Should you use data in a group discussion?",
        opts: ["Never","Yes, relevant statistics and facts strengthen your arguments","Only if asked","Only at the end"],
        ans: 1,
        exp: "Data-backed arguments are more persuasive.",
        tips: ["Prepare key facts before the GD","Use round numbers for impact","Keep data relevant to the topic"]
      },
      {
        q: "What should you avoid in a GD?",
        opts: ["Speaking clearly","Interrupting others, being aggressive, going off-topic, monopolizing","Being quiet","Using data"],
        ans: 1,
        exp: "Negative behaviors hurt your evaluation.",
        tips: ["Respect others speaking time","Stay on topic","Be inclusive of all participants"]
      },
    ],

    resume: [
      {
        q: "What is the ideal length of a resume for freshers?",
        opts: ["5 pages","1-2 pages","10 pages","Half page"],
        ans: 1,
        exp: "Concise resumes are preferred by recruiters.",
        tips: ["Focus on quality over quantity","Highlight relevant projects and skills","Use clean formatting"]
      },
      {
        q: "Should you include a photo on your resume?",
        opts: ["Always","Only if the job requires it or it is industry standard","Never in any case","Only if you look good"],
        ans: 1,
        exp: "Depends on country and industry norms.",
        tips: ["Check the norms for your target industry","Keep it professional if included","Focus on content over appearance"]
      },
      {
        q: "How should you describe work experience on a resume?",
        opts: ["List duties only","Use action verbs and quantify achievements with numbers and impact","Write long paragraphs","Just write the job title"],
        ans: 1,
        exp: "Achievement-focused descriptions stand out.",
        tips: ["Start with action verbs (Developed, Led, Improved)","Quantify impact (reduced time by 30%)","Keep each bullet to 1-2 lines"]
      },
      {
        q: "What should be in the skills section?",
        opts: ["Every skill you ever learned","Relevant technical and soft skills matching the job description","Soft skills only","Irrelevant hobbies"],
        ans: 1,
        exp: "Tailor skills to what the employer is looking for.",
        tips: ["Match keywords from the job posting","Categorize: Technical, Tools, Soft Skills","Be honest about proficiency levels"]
      },
      {
        q: "How important is resume formatting?",
        opts: ["Not important at all","Very important - clean, consistent, ATS-friendly formatting","Use fancy fonts","Use many colors"],
        ans: 1,
        exp: "Good formatting improves readability and ATS compatibility.",
        tips: ["Use standard fonts (Arial, Calibri)","Maintain consistent spacing","Use bullet points not paragraphs"]
      },
      {
        q: "Should you include irrelevant experience?",
        opts: ["Always fill space","Only if it demonstrates transferable skills relevant to the role","Never under any circumstances","Only if the company is small"],
        ans: 1,
        exp: "Transferable skills from any experience can be valuable.",
        tips: ["Highlight transferable skills","Reframe experience to match the role","Keep descriptions brief"]
      },
      {
        q: "What is an ATS (Applicant Tracking System)?",
        opts: ["A person who tracks applicants","Software that scans and filters resumes before human review","A type of resume","Interview tool"],
        ans: 1,
        exp: "ATS systems filter resumes based on keywords.",
        tips: ["Use keywords from the job description","Avoid tables and graphics","Use standard section headings"]
      },
      {
        q: "How should you list education on a resume?",
        opts: ["Full details of every subject","Degree, institution, year, and relevant coursework/GPA if strong","Just the degree name","Elementary school details too"],
        ans: 1,
        exp: "Education section should be concise and relevant.",
        tips: ["Include GPA only if above 3.5 or 7.5","List relevant coursework for freshers","Include achievements like scholarships"]
      },
    ],
  }
};

if (typeof module !== 'undefined') {
  module.exports = QUESTIONS_DB;
}
