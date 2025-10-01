
const number = document.querySelector(".number");

const form = document.querySelector("#form-1");
const listItem = document.querySelector(".list-item");
const numberPlays = document.querySelector(".number-play");
const numberRepeat = document.querySelector(".number-of-repeat");
const numberRepeatNow = document.querySelector(".number-of-repeat-now");
const dataAnalysis = document.querySelector(".data-analysis");
const dataAnalysis20 = document.querySelector(".data-analysis20");
const dataAnalysis30 = document.querySelector(".data-analysis30");
const inputTime = document.querySelector(".input-datetime");
const titleNumber = document.querySelector(".title-number");
const timeNumber = document.querySelector(".time-play");
const hiddenInput = document.querySelector(".hidden-input");
const wrapTitle = document.querySelector(".wrap-title");
const totalMoneyEl = document.querySelector(".total-money");
const listNumberCorrect = document.querySelector(".list-index-number-correct");

const sameNumberEl = document.querySelector(".same-number");
const thanOneNumberEl = document.querySelector(".than-one-number");
const thanTwoNumberEl = document.querySelector(".than-two-number");
const thanTenNumberEl = document.querySelector(".than-ten-number");

const lessOneNumberEl = document.querySelector(".less-one-number");
const lessTwoNumberEl = document.querySelector(".less-two-number");
const lessTenNumberEl = document.querySelector(".less-ten-number");
const reverseNumberEl = document.querySelector(".reverse-number");

const form2 = document.querySelector("#form-2");
const listNumbered = document.querySelector(".list-number");
const dataFromAPI = document.querySelector(".get-data");


const listTagDataEl = document.querySelector(".list-tag-data");
const listLienTiepEl = document.querySelector(".list-number-lien-tiep");
const lienTiepEl = document.querySelector(".number-lien-tiep");

const listSameNumber = document.querySelector(".list-same-data");

const listOfTX1 = document.querySelector('.list-of-tx1')
const numCorrect1 = document.querySelector('.num-correct-1')
const numberNeedPlay1 = document.querySelector('.number-need-play-1')

const listOfTX2 = document.querySelector('.list-of-tx2')
const numCorrect2 = document.querySelector('.num-correct-2')
const numberNeedPlay2 = document.querySelector('.number-need-play-2')

const listOfTX3 = document.querySelector('.list-of-tx3')
const numCorrect3 = document.querySelector('.num-correct-3')
const numberNeedPlay3 = document.querySelector('.number-need-play-3')

const listOfTX4 = document.querySelector('.list-of-tx4')
const numCorrect4 = document.querySelector('.num-correct-4')
const numberNeedPlay4 = document.querySelector('.number-need-play-4')

const listOfTX5 = document.querySelector('.list-of-tx5')
const numCorrect5 = document.querySelector('.num-correct-5')
const numberNeedPlay5 = document.querySelector('.number-need-play-5')
const totalNumberRepeatEl = document.querySelector('.total-num-repeat')

const totalNumNeedPlayEl = document.querySelector('.total-num-need-play-3')
let totalNumNeedPlay = 0

const totalNumNeedPlay4El = document.querySelector('.total-num-need-play-4')

const moneyPreSentNumberEl = document.querySelector('.money-present-number')
const moneyLargeNumberEl = document.querySelector('.money-large-number')
const moneyWinlosNumberEl = document.querySelector('.money-winlose-number')

const indexTempEl = document.querySelector('.index-number-money')
const indexLargeTempEl = document.querySelector('.index-large-number-money')
const listIndexNumberMoneyEl = document.querySelector('.list-index-number-money')


let totalNumNeedPlay4 = 0

let numberTime = 0;

let numTemp1 = 0
let numTemp2 = 0
let numTemp3 = 0
let numTemp4 = 0
let numTemp5 = 0

let totalMoneyNum1 = 0
let totalMoneyNum2 = 0
let totalMoneyNum3 = 0
let totalMoneyNum4 = 0
let totalMoneyNum5 = 0

let tempIndex = 1
let tempLargeIndex = 1
let listTempIndex = []
let moneyPreSentNumber = 0
let moneyLargeNumber = 0
let moneyWinlosNumber = 0

let numbers = [];
let numbersNeedPlay = [];
let listOfIndexNumberCorrect = [];
let probalityNumber = [];
let probalityOfANummbers = [];
let allNumbers = [];
let listOfNumberRepeat = []
let listTimeNumerRepeat = []
let temp1 = 0;
let temp2 = 0;
let numLienTiep = 0;

let listOfSameNumber = [];
let listOfLessOneNumber = [];
let listOfLessTwoNumber = [];
let listOfLessTenNumber = [];
let listOfThanOneNumber = [];
let listOfThanTwoNumber = [];
let listOfThanTenNumber = [];
let listOfReverseNumber = [];
let listOfNumberLienTiep = [];
let listOfTaiXiu = [];

for (let i = 0; i < 100; i++) {
  numbers[i] = new Array();
  probalityNumber[i] = 0;
  listOfIndexNumberCorrect[i] = 0;
}

let preventNumber = -1;
let presentNumber = -1;
let totalNumber = 0;
let largeOfNumberRepeat = 0;
let numberOfRepeat = 0;
let totalMoney = 0;
let totalMoneyTag = 0;
let totalSameTwoNumber = 0;
let countSameTwoNumber = 1;
let countSameNumber = 0;
let tempTX1 = 0
let tempTX2 = 0
let tempTX3 = 0
let tempTX4 = 0
let tempTX5 = 0
let totalNumberRepeat = 0
let tempTotalNumberRepeat = 0
let totalRealNumberReapeat = 0
let tempTotalNumberRepeat100 = 0
let totalRealNumberReapeat100 = 0

let totalListSameNumber = 0

let listNumberDeDacBiet4 = []
let listNumberDeDacBiet5 = []

for (let i = 0; i < 10; i++) {
  listNumberDeDacBiet4[i] = 0
  listNumberDeDacBiet5[i] = 0
}

var allNumber = document.createElement("span");
var twentyNumberLast = document.createElement("span");
var thirdtyNumberLast = document.createElement("span");


// base function

const addTwoTime = (str1, str2) => {
  const time1 = str1.split(":");
  const time2 = str2.split(":");
  const time3 = time1.map((num) => parseInt(num));
  const time4 = time2.map((num) => parseInt(num));
  const timeResult = [0, 0, 0];

  if (time3[2] + time4[2] >= 60) {
    timeResult[1] = 1;
    timeResult[2] = time3[2] + time4[2] - 60;
  } else {
    timeResult[2] = time3[2] + time4[2];
  }
  if (time3[1] + time4[1] + timeResult[1] >= 60) {
    timeResult[0] = 1;
    timeResult[1] = time3[1] + time4[1] + timeResult[1] - 60;
  } else {
    timeResult[1] = time3[1] + time4[1] + timeResult[1];
  }
  if (time3[0] + time4[0] + timeResult[0] >= 24) {
    timeResult[0] = time3[0] + time4[0] + timeResult[0] - 24;
  } else {
    timeResult[0] = time3[0] + time4[0] + timeResult[0];
  }
  return timeResult.join(":");
};

const convertNumberToTime = (num) => {
  const secondsPerOnce = 45;
  num %= 10000;
  const stoneTime = "07:00:06";
  const result = new Date(num * secondsPerOnce * 1000)
    .toISOString()
    .slice(11, 19);
  return addTwoTime(stoneTime, result);
};

const isSameNumber = (num1, num2) => {
  if (num1 <= 49 && num2 <= 49) return true;
  else if (num1 > 49 && num2 > 49) {
    return true;
  } else return false;
};

const getNumberTitle = (num) => {
  tempNum = num % 10000;
  if (tempNum >= 1920) {
    const date = new Date();
    num = `${date.getFullYear()}${(date.getMonth() + 1) < 10 ? `0${date.getMonth() + 1}` : `${date.getMonth() + 1}`}${(date.getDate()) < 10 ? `0${date.getDate()}` : `${date.getDate()}`}0001`;
    // num = +num
    return +num;
  } else return num + 1;
};

const hanldeWithTX = (listOfTX, num) => {
  if (listOfTX.childElementCount > 7) {
    const lastChildEl = listOfTX.lastChild
    const prevlastChildEl1 = lastChildEl.previousElementSibling
    const prevlastChildEl2 = prevlastChildEl1.previousElementSibling
    const prevlastChildEl3 = prevlastChildEl2.previousElementSibling
    const prevlastChildEl4 = prevlastChildEl3.previousElementSibling
    const prevlastChildEl5 = prevlastChildEl4.previousElementSibling
    const prevlastChildEl6 = prevlastChildEl5.previousElementSibling
    const prevlastChildEl7 = prevlastChildEl6.previousElementSibling

    // if (lastChildEl.childElementCount > 4 && prevlastChildEl1.childElementCount > 2){
    //   console.log('zo danh may');

    // }else if (lastChildEl.childElementCount == 1 && ((prevlastChildEl1.childElementCount > 3 &&
    //   prevlastChildEl2.childElementCount > 4))){
    //     console.log(`Danh ${num} nay`)
    // }else if (lastChildEl.childElementCount == 2 && ((prevlastChildEl1.childElementCount > 3 &&
    //   prevlastChildEl2.childElementCount > 4))){
    //     totalMoneyNum4 = totalMoneyNum4 + 1
    //     console.log(`Total ${num}: `, totalMoneyNum4)
    // }else if(lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
    //    && ((prevlastChildEl3.childElementCount > 3 &&
    //   prevlastChildEl2.childElementCount > 4))){
    //     totalMoneyNum4 = totalMoneyNum4 + 2
    //     console.log(`Total ${num}: `, totalMoneyNum4)
    //   }else if(lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1 
    //     && prevlastChildEl2.childElementCount == 1 && ((prevlastChildEl4.childElementCount > 3 &&
    //   prevlastChildEl3.childElementCount > 4))){
    //     totalMoneyNum4 = totalMoneyNum4 + 4
    //     console.log(`Total ${num}: `, totalMoneyNum4)
    //   }else if(lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1 
    //     && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && ((prevlastChildEl5.childElementCount > 3 &&
    //   prevlastChildEl4.childElementCount > 4))){
    //     totalMoneyNum4 = totalMoneyNum4 + 8
    //     console.log(`Total ${num}: `, totalMoneyNum4)
    //   }else if(lastChildEl.childElementCount == 1 && prevlastChildEl1.childElementCount == 1 
    //     && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1 && ((prevlastChildEl6.childElementCount > 3 &&
    //   prevlastChildEl5.childElementCount > 4))){
    //     totalMoneyNum4 = totalMoneyNum4 - 32
    //     console.log(`Total ${num}: `, totalMoneyNum4)
    //   }


    {if ((prevlastChildEl1.childElementCount > 4 &&
      lastChildEl.childElementCount > 3) || (prevlastChildEl1.childElementCount > 3 &&
        lastChildEl.childElementCount > 4) || (prevlastChildEl1.childElementCount == 4 &&
      lastChildEl.childElementCount == 4) || (prevlastChildEl1.childElementCount == 3 &&
        lastChildEl.childElementCount == 3)) {
      console.log('zo danh may ', num);
      audio.play();

    } else if (lastChildEl.childElementCount == 1 && ((prevlastChildEl1.childElementCount > 4 &&
      prevlastChildEl2.childElementCount > 3) || (prevlastChildEl1.childElementCount > 3 &&
        prevlastChildEl2.childElementCount > 4) || (prevlastChildEl1.childElementCount == 4 &&
      prevlastChildEl2.childElementCount == 4) || (prevlastChildEl1.childElementCount == 3 &&
        prevlastChildEl2.childElementCount == 3))) {
      console.log(`Danh ${num} nay`)
    } else if (lastChildEl.childElementCount == 2 && ((prevlastChildEl1.childElementCount > 4 &&
      prevlastChildEl2.childElementCount > 3) || (prevlastChildEl1.childElementCount > 3 &&
        prevlastChildEl2.childElementCount > 4) || (prevlastChildEl1.childElementCount == 4 &&
      prevlastChildEl2.childElementCount ==4) || (prevlastChildEl1.childElementCount == 3 &&
        prevlastChildEl2.childElementCount ==3))) {
      totalMoneyNum4 = totalMoneyNum4 + 1
      console.log(`Total ${num}: `, totalMoneyNum4)
    } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
      && ((prevlastChildEl2.childElementCount > 4 &&
        prevlastChildEl3.childElementCount > 3) || (prevlastChildEl3.childElementCount > 3 &&
          prevlastChildEl2.childElementCount > 4) || (prevlastChildEl2.childElementCount == 4 &&
        prevlastChildEl3.childElementCount ==4) || (prevlastChildEl3.childElementCount == 3 &&
          prevlastChildEl2.childElementCount ==3))) {
      totalMoneyNum4 = totalMoneyNum4 + 2
      console.log(`Total ${num}: `, totalMoneyNum4)
    } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl2.childElementCount == 1 && ((prevlastChildEl3.childElementCount > 4 &&
        prevlastChildEl4.childElementCount > 3) || (prevlastChildEl4.childElementCount > 3 &&
          prevlastChildEl3.childElementCount > 4) || (prevlastChildEl3.childElementCount == 4 &&
        prevlastChildEl4.childElementCount ==4) || (prevlastChildEl4.childElementCount == 3 &&
          prevlastChildEl3.childElementCount ==3))) {
      totalMoneyNum4 = totalMoneyNum4 + 4
      console.log(`Total ${num}: `, totalMoneyNum4)
    } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && ((prevlastChildEl4.childElementCount > 4 &&
        prevlastChildEl5.childElementCount > 3) || (prevlastChildEl5.childElementCount > 3 &&
          prevlastChildEl4.childElementCount > 4) || (prevlastChildEl4.childElementCount == 4 &&
        prevlastChildEl5.childElementCount ==4) || (prevlastChildEl5.childElementCount == 3 &&
          prevlastChildEl4.childElementCount ==3))) {
      totalMoneyNum4 = totalMoneyNum4 + 8
      console.log(`Total ${num}: `, totalMoneyNum4)
    } else if (lastChildEl.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1 && ((prevlastChildEl5.childElementCount > 4 &&
        prevlastChildEl6.childElementCount > 3) || (prevlastChildEl6.childElementCount > 3 &&
          prevlastChildEl5.childElementCount > 4) || (prevlastChildEl5.childElementCount == 4 &&
        prevlastChildEl6.childElementCount ==4) || (prevlastChildEl6.childElementCount == 3 &&
          prevlastChildEl5.childElementCount ==3))) {
      totalMoneyNum4 = totalMoneyNum4 - 32
      console.log(`Total ${num}: `, totalMoneyNum4)
    }}

    // {if ((prevlastChildEl1.childElementCount > 4 &&
    //   prevlastChildEl2.childElementCount > 3) || (prevlastChildEl1.childElementCount > 3 &&
    //     prevlastChildEl2.childElementCount > 4)) {
    //   console.log('zo danh may');
    //   audio.play();

    // } else if (lastChildEl.childElementCount == 1 && ((prevlastChildEl1.childElementCount > 4 &&
    //   prevlastChildEl2.childElementCount > 3) || (prevlastChildEl1.childElementCount > 3 &&
    //     prevlastChildEl2.childElementCount > 4))) {
    //   console.log(`Danh ${num} nay`)
    // } else if (lastChildEl.childElementCount == 2 && ((prevlastChildEl1.childElementCount > 4 &&
    //   prevlastChildEl2.childElementCount > 3) || (prevlastChildEl1.childElementCount > 3 &&
    //     prevlastChildEl2.childElementCount > 4))) {
    //   totalMoneyNum4 = totalMoneyNum4 + 1
    //   console.log(`Total ${num}: `, totalMoneyNum4)
    // } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
    //   && ((prevlastChildEl2.childElementCount > 4 &&
    //     prevlastChildEl3.childElementCount > 3) || (prevlastChildEl3.childElementCount > 3 &&
    //       prevlastChildEl2.childElementCount > 4))) {
    //   totalMoneyNum4 = totalMoneyNum4 + 2
    //   console.log(`Total ${num}: `, totalMoneyNum4)
    // } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
    //   && prevlastChildEl2.childElementCount == 1 && ((prevlastChildEl3.childElementCount > 4 &&
    //     prevlastChildEl4.childElementCount > 3) || (prevlastChildEl4.childElementCount > 3 &&
    //       prevlastChildEl3.childElementCount > 4))) {
    //   totalMoneyNum4 = totalMoneyNum4 + 4
    //   console.log(`Total ${num}: `, totalMoneyNum4)
    // } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
    //   && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && ((prevlastChildEl4.childElementCount > 4 &&
    //     prevlastChildEl5.childElementCount > 3) || (prevlastChildEl5.childElementCount > 3 &&
    //       prevlastChildEl4.childElementCount > 4))) {
    //   totalMoneyNum4 = totalMoneyNum4 + 8
    //   console.log(`Total ${num}: `, totalMoneyNum4)
    // } else if (lastChildEl.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
    //   && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1 && ((prevlastChildEl5.childElementCount > 4 &&
    //     prevlastChildEl6.childElementCount > 3) || (prevlastChildEl6.childElementCount > 3 &&
    //       prevlastChildEl5.childElementCount > 4))) {
    //   totalMoneyNum4 = totalMoneyNum4 - 32
    //   console.log(`Total ${num}: `, totalMoneyNum4)
    // }}

  // if ((prevlastChildEl1.childElementCount == 4 &&
  //   prevlastChildEl2.childElementCount == 4) || (prevlastChildEl1.childElementCount == 3 &&
  //     prevlastChildEl2.childElementCount == 3)) {
  //   console.log('zo danh may');
  //   audio.play();

  // } else if (lastChildEl.childElementCount == 1 && ((prevlastChildEl1.childElementCount == 4 &&
  //   prevlastChildEl2.childElementCount == 4) || (prevlastChildEl1.childElementCount == 3 &&
  //     prevlastChildEl2.childElementCount == 3))) {
  //   console.log(`Danh ${num} nay`)
  // } else if (lastChildEl.childElementCount == 2 && ((prevlastChildEl1.childElementCount == 4 &&
  //   prevlastChildEl2.childElementCount == 4) || (prevlastChildEl1.childElementCount == 3 &&
  //     prevlastChildEl2.childElementCount == 3))) {
  //   totalMoneyNum4 = totalMoneyNum4 + 1
  //   console.log(`Total ${num}: `, totalMoneyNum4)
  // } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
  //   && ((prevlastChildEl2.childElementCount == 4 &&
  //     prevlastChildEl3.childElementCount == 4) || (prevlastChildEl3.childElementCount == 3 &&
  //       prevlastChildEl2.childElementCount == 3))) {
  //   totalMoneyNum4 = totalMoneyNum4 + 2
  //   console.log(`Total ${num}: `, totalMoneyNum4)
  // } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
  //   && prevlastChildEl2.childElementCount == 1 && ((prevlastChildEl3.childElementCount == 4 &&
  //     prevlastChildEl4.childElementCount == 4) || (prevlastChildEl4.childElementCount == 3 &&
  //       prevlastChildEl3.childElementCount == 3))) {
  //   totalMoneyNum4 = totalMoneyNum4 + 4
  //   console.log(`Total ${num}: `, totalMoneyNum4)
  // } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1
  //   && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && ((prevlastChildEl4.childElementCount == 4 &&
  //     prevlastChildEl5.childElementCount == 4) || (prevlastChildEl5.childElementCount == 3 &&
  //       prevlastChildEl4.childElementCount == 3))) {
  //   totalMoneyNum4 = totalMoneyNum4 + 8
  //   console.log(`Total ${num}: `, totalMoneyNum4)
  // } else if (lastChildEl.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
  //   && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1 && ((prevlastChildEl5.childElementCount == 4 &&
  //     prevlastChildEl6.childElementCount == 4) || (prevlastChildEl6.childElementCount == 3 &&
  //       prevlastChildEl5.childElementCount == 3))) {
  //   totalMoneyNum4 = totalMoneyNum4 - 32
  //   console.log(`Total ${numberTime} ${num}: `, totalMoneyNum4)
  //   console.log(`${prevlastChildEl5.childElementCount} ${prevlastChildEl6.childElementCount}`)
    
  // }

  }


}

// event in apps

inputTime.addEventListener("input", (e) => {
  numberTime = +`${e.target.value}`;
  titleNumber.textContent = numberTime;
});

hiddenInput.addEventListener("click", () => {
  wrapTitle.classList.add("hidden");
});

let isGettting = false
let idInterval

const worker = new Worker('worker.js')

const handleCalculatorNumber = (listNumberNeedCal, name) => {
  if (listNumberNeedCal.length > 7) {
    console.log(name)
    let lent = listNumberNeedCal.length
    if (Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80) == Math.floor(listNumberNeedCal[lent - 3].id % 10000 / 80) &&
      Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80) != Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80)) {
      console.log('Da zo')
      if (Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80) + 1 == Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) {
        console.log('Da zo trung');

        totalListSameNumber = totalListSameNumber + (99 - Math.floor((listNumberNeedCal[lent - 1].id % 10000 / 80 - Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) * 80))
        console.log(`${totalListSameNumber} | ${listNumberNeedCal[lent - 1].id} || ${listNumberNeedCal[lent - 2].id}`)
      } else if (Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80) + 2 == Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) {
        console.log('Da zo trung 2');

        totalListSameNumber = totalListSameNumber + (130 - Math.floor((listNumberNeedCal[lent - 1].id % 10000 / 80 - Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) * 80 - 70) * 2)
        console.log(`${totalListSameNumber} | ${listNumberNeedCal[lent - 1].id} || ${listNumberNeedCal[lent - 2].id}`)
      }

      else {
        console.log('Da zo xit')
        totalListSameNumber = totalListSameNumber - 210
        console.log(`${totalListSameNumber} | ${listNumberNeedCal[lent - 1].id}`)

      }
    }

  }
}


let prevTitle = '0'

const handleRenderData = (event) => {
  const data = event.data.result;
  if (prevTitle != data[0].title) {
    prevTitle = data[0].title
    let num = parseInt(data[0].number.slice(-2)).toString()
    let num1 = data[0].number.split('')[0]
    let num2 = data[0].number.split('')[1]
    let num3 = data[0].number.split('')[2]
    let num4 = data[0].number.split('')[3]
    let num5 = data[0].number.split('')[4]
    mainFn(num, data[0].title)
    getListTaiXiu1(num1)
    getListTaiXiu2(num2)
    getListTaiXiu3(num3)
    getListTaiXiu4(num4)
    getListTaiXiu5(num5)
    number.value = num
    // console.log(data[0].title)
  }
}

dataFromAPI.addEventListener('click', () => {
  if (isGettting) {
    worker.removeEventListener('message', handleRenderData)
    isGettting = false
    dataFromAPI.textContent = 'Dung nhan API'
  } else {
    worker.postMessage("message");

    worker.addEventListener('message', handleRenderData);

    isGettting = true
    dataFromAPI.textContent = 'Dang nhan API'
  }
})

const audio = new Audio('./sound/sound1.mp3');

const mainFn = (num1, title = '') => {
  dataAnalysis.textContent = "";
  dataAnalysis20.textContent = "";
  dataAnalysis30.textContent = "";
  // Tong so da nhap
  totalNumber++;
  probalityNumber[num1]++;
  allNumbers.push(num1);
  // if (totalNum == -1){
  //   allNumbers.push(totalNum);
  // }else{
  // }
  localStorage.setItem("allNumbers", allNumbers);

  if (allNumbers.length > 12) {
    if (
      !isSameNumber(
        allNumbers[allNumbers.length - 1],
        allNumbers[allNumbers.length - 11]
      )
    ) {
      numberOfRepeat++;
      numberRepeatNow.textContent = numberOfRepeat;
      if (numberOfRepeat == 6) {
        // console.log('da den gio danh: ', numberTime + 1)
        // audio.play();
      }
    } else {
      listOfNumberRepeat.push(numberOfRepeat)
      if (numberOfRepeat > 5) {
        listTimeNumerRepeat.push(convertNumberToTime(numberTime))
        // console.log('Thua roi do: ', numberTime + 1)
      }
      if (numberOfRepeat <= 5) {
        if (numberOfRepeat == 0) {
          totalNumberRepeat = totalNumberRepeat + 1
          //x1
        } else if (numberOfRepeat == 1) {
          totalNumberRepeat = totalNumberRepeat + 2
          //x3
        } else if (numberOfRepeat == 2) {
          totalNumberRepeat = totalNumberRepeat + 4
          //x8
        } else if (numberOfRepeat == 3) {
          totalNumberRepeat = totalNumberRepeat + 8
          //x20
        } else if (numberOfRepeat == 4 || numberOfRepeat == 5) {
          totalNumberRepeat = totalNumberRepeat + 8
          //x40 x80 x160
        }

        // else if (numberOfRepeat == 4 || numberOfRepeat == 5 || numberOfRepeat == 6) {
        //   totalNumberRepeat = totalNumberRepeat + 8
        //   //x40 x80 x160
        // }

        var itemMoney = document.createElement("li");
        itemMoney.classList.add("green");
        itemMoney.textContent = `Thang: ${totalNumberRepeat}`;
        totalNumberRepeatEl.appendChild(itemMoney);

        itemMoney.scrollIntoView({ behavior: 'smooth', block: 'center' })

      } else {
        if (tempTotalNumberRepeat != 0 && numberTime % 1000 > 600){
          if (totalNumberRepeat - tempTotalNumberRepeat > 150){
            totalRealNumberReapeat = totalRealNumberReapeat + 150
            console.log("So tien da thang khi danh so trung nhau cua so 1 va so 10 150: ", totalRealNumberReapeat)
          }else{
            totalRealNumberReapeat = totalRealNumberReapeat - (152 - (totalNumberRepeat - tempTotalNumberRepeat))
            console.log("So tien da thua khi danh so trung nhau cua so 1 va so 10 150: ", totalRealNumberReapeat)
          }
          // if (totalNumberRepeat - tempTotalNumberRepeat > 200){
          //   totalRealNumberReapeat100 = totalRealNumberReapeat100 + 200
          //   console.log("So tien da thang khi danh so trung nhau cua so 1 va so 10 100: ", totalRealNumberReapeat100)
          // }else{
          //   totalRealNumberReapeat100 = totalRealNumberReapeat100 - (152 - (totalNumberRepeat - tempTotalNumberRepeat))
          //   console.log("So tien da thua khi danh so trung nhau cua so 1 va so 10 100: ", totalRealNumberReapeat100)
          // }
        }
        totalNumberRepeat = totalNumberRepeat - 152
        tempTotalNumberRepeat = totalNumberRepeat
        var itemMoney = document.createElement("li");
        itemMoney.classList.add("red");
        itemMoney.textContent = `Thua: ${totalNumberRepeat}`;
        totalNumberRepeatEl.appendChild(itemMoney);

        itemMoney.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }

      numberOfRepeat = 0;
      numberRepeatNow.textContent = numberOfRepeat;
    }

    if (numberOfRepeat > largeOfNumberRepeat) {
      largeOfNumberRepeat = numberOfRepeat;
      numberRepeat.textContent = largeOfNumberRepeat;
    }
  }

  // Kiem tra so gan nhat voi so lap lai tung so 4 5
  // {
  //   let num2 = +num1
  //   if (num2 < 10){

  //   }else{
  //     let tempNum4 = allNumbers[allNumbers.length - 1].split('')[0]
  //     let tempNum5 = allNumbers[allNumbers.length - 1].split('')[1]
  //     let isGetNum4 = false
  //     let isGetNum5 = false
  //     let so4 = 0
  //     let so5 = 0
  //     if (allNumbers.length > 1){
  //       for (let i = allNumbers.length - 2; i >= 0; i--){
  //         if (allNumbers[i].split('')[0] == tempNum4 && isGetNum4 == false){
  //           isGetNum4 = true
  //           so4 = allNumbers.length - 2 - i
  //         }
  //         if (allNumbers[i].split('')[1] == tempNum5 && isGetNum5 == false){
  //           isGetNum5 = true
  //           so5 = allNumbers.length - 2 - i
  //         }

  //         if (isGetNum4 == true && isGetNum5 == true){
  //           console.log('so 4: ', so4)
  //           console.log('so 5: ', so5)
  //           break
  //         }
  //       }

  //     }
  //   }


  // }

  {
    let num2 = +num1
    if (num2 < 10) {
      // console.log('So 4: ', listNumberDeDacBiet4[0])
      // console.log('So 5: ', listNumberDeDacBiet5[num2])
      listNumberDeDacBiet4[0] = 0
      for (let i = 1; i < 10; i++) {
        listNumberDeDacBiet4[i]++
      }
      for (let i = 0; i < 10 && i != num2; i++) {
        if (i != num2) {
          listNumberDeDacBiet5[i]++
        } else {
          listNumberDeDacBiet5[i] = 0
        }
      }
      // console.log(listNumberDeDacBiet4)
      // console.log(listNumberDeDacBiet5)
    } else {
      let tempNum4 = +(allNumbers[allNumbers.length - 1].split('')[0])
      let tempNum5 = +(allNumbers[allNumbers.length - 1].split('')[1])
      // console.log('So 4: ', listNumberDeDacBiet4[tempNum4])
      // console.log('So 5: ', listNumberDeDacBiet5[tempNum5])
      for (let i = 0; i < 10; i++) {
        if (i != tempNum4) {
          listNumberDeDacBiet4[i]++
        } else {
          listNumberDeDacBiet4[i] = 0
        }
      }
      for (let i = 0; i < 10; i++) {
        if (i != tempNum5) {
          listNumberDeDacBiet5[i]++
        } else {
          listNumberDeDacBiet5[i] = 0
        }
      }
      // console.log(listNumberDeDacBiet4)
      // console.log(listNumberDeDacBiet5)
    }
  }


  allNumber.textContent = allNumbers.slice(-10).join("|");
  twentyNumberLast.textContent = allNumbers.slice(-20, -10).join("|");
  thirdtyNumberLast.textContent = allNumbers.slice(-30, -20).join("|");

  if (preventNumber === -1) {
    preventNumber = num1;
  } else {
    listItem.textContent = "";
    numberPlays.textContent = "";
    let tempNum = +num1;

    timeNumber.textContent = convertNumberToTime(numberTime)

    // kiem tra nhung so nguoc voi ket qua da ra
    if (numbers[preventNumber].length >= 30) {
      const newArray = numbers[preventNumber].filter(
        (item, index) => numbers[preventNumber].indexOf(item) === index
      );
      if (newArray.lengthv > 31) newArray = newArray.slice(-31);
      if (newArray.length >= 30) {
        const isSameNumberAtArray = numbers[preventNumber].find((num) => {
          return num == num1;
        });

        if (isSameNumberAtArray) {
          totalMoney = totalMoney - (100 - newArray.length);
          var itemMoney = document.createElement("li");
          itemMoney.classList.add("red");
          itemMoney.textContent = `Thua: ${totalMoney}`;
          totalMoneyEl.appendChild(itemMoney);
        } else {
          totalMoney = totalMoney + newArray.length;
          var itemMoney = document.createElement("li");
          itemMoney.classList.add("green");
          itemMoney.textContent = `Thang: ${totalMoney}`;
          totalMoneyEl.appendChild(itemMoney);
        }
      }
    }

    // kiem tra so trung voi so dang 11 22 33
    {
      numbersNeedPlay.forEach((num) => {
        const sameTwoNumber1 = num.toString().split("");
        if (
          (sameTwoNumber1.length == 2 &&
            sameTwoNumber1[0] == sameTwoNumber1[1]) ||
          num == 0
        ) {
          const sameTwoNumber = num1.split("");
          if (
            (sameTwoNumber.length > 1 &&
              sameTwoNumber[0] == sameTwoNumber[1]) ||
            num1 == 0
          ) {
            totalSameTwoNumber = totalSameTwoNumber + 89;
            countSameTwoNumber = 1;
            var itemMoney = document.createElement("li");
            itemMoney.classList.add("green");
            itemMoney.textContent = `Thang: ${totalSameTwoNumber}`;
            listSameNumber.appendChild(itemMoney);
          } else {
            countSameTwoNumber++;
            totalSameTwoNumber = totalSameTwoNumber - 10;

            var itemMoney = document.createElement("li");
            itemMoney.classList.add("red");
            itemMoney.textContent = `Thua: ${totalSameTwoNumber}`;
            listSameNumber.appendChild(itemMoney);
          }
        }
      });
    }

    // kiem tra nhung so trung voi so cua danh sach so can danh bang 3

    {
      if (numbersNeedPlay.length == 3) {
        let arrayNeedPlays1 = []
        let arrayNeedPlays2 = []
        const number1 = numbersNeedPlay[0].toString().split('')
        const number2 = numbersNeedPlay[1].toString().split('')
        const number3 = numbersNeedPlay[2].toString().split('')

        if (number1.length == 2) {
          arrayNeedPlays1.push(number1[0])
          arrayNeedPlays2.push(number1[1])
        } else if (number1.length == 1) {
          arrayNeedPlays1.push('0')
          arrayNeedPlays2.push(number1[0])
        }

        if (number2.length == 2) {
          arrayNeedPlays1.push(number2[0])
          arrayNeedPlays2.push(number2[1])
        } else if (number2.length == 1) {
          arrayNeedPlays1.push('0')
          arrayNeedPlays2.push(number2[0])
        }

        if (number3.length == 2) {
          arrayNeedPlays1.push(number3[0])
          arrayNeedPlays2.push(number3[1])
        } else if (number3.length == 1) {
          arrayNeedPlays1.push('0')
          arrayNeedPlays2.push(number3[0])
        }

        const listNum = num1.toString().split('')
        let tempNum1
        let tempNum2
        if (listNum.length == 1) {
          tempNum1 = 0
          tempNum2 = listNum[0]
        } else if (listNum.length == 2) {
          tempNum1 = listNum[0]
          tempNum2 = listNum[1]
        }


        const isSussces1 = arrayNeedPlays1.find(num => num == tempNum1)
        const isSussces2 = arrayNeedPlays2.find(num => num == tempNum2)
        if (isSussces1 && isSussces2) {
          totalNumNeedPlay = totalNumNeedPlay + 90
          var itemMoney = document.createElement("li");
          itemMoney.classList.add("green");
          itemMoney.textContent = `Thang: ${totalNumNeedPlay}`;
          totalNumNeedPlayEl.appendChild(itemMoney);
        } else {
          totalNumNeedPlay = totalNumNeedPlay - 9
          var itemMoney = document.createElement("li");
          itemMoney.classList.add("red");
          itemMoney.textContent = `Thua: ${totalNumNeedPlay}`;
          totalNumNeedPlayEl.appendChild(itemMoney);
        }
      }
    }


    {
      if (numbersNeedPlay.length == 4) {
        let arrayNeedPlays1 = []
        let arrayNeedPlays2 = []
        const number1 = numbersNeedPlay[0].toString().split('')
        const number2 = numbersNeedPlay[1].toString().split('')
        const number3 = numbersNeedPlay[2].toString().split('')
        const number4 = numbersNeedPlay[3].toString().split('')

        if (number1.length == 2) {
          arrayNeedPlays1.push(number1[0])
          arrayNeedPlays2.push(number1[1])
        } else if (number1.length == 1) {
          arrayNeedPlays1.push('0')
          arrayNeedPlays2.push(number1[0])
        }

        if (number2.length == 2) {
          arrayNeedPlays1.push(number2[0])
          arrayNeedPlays2.push(number2[1])
        } else if (number2.length == 1) {
          arrayNeedPlays1.push('0')
          arrayNeedPlays2.push(number2[0])
        }

        if (number3.length == 2) {
          arrayNeedPlays1.push(number3[0])
          arrayNeedPlays2.push(number3[1])
        } else if (number3.length == 1) {
          arrayNeedPlays1.push('0')
          arrayNeedPlays2.push(number3[0])
        }

        if (number4.length == 2) {
          arrayNeedPlays1.push(number4[0])
          arrayNeedPlays2.push(number4[1])
        } else if (number4.length == 1) {
          arrayNeedPlays1.push('0')
          arrayNeedPlays2.push(number4[0])
        }

        const listNum = num1.toString().split('')
        let tempNum1
        let tempNum2
        if (listNum.length == 1) {
          tempNum1 = 0
          tempNum2 = listNum[0]
        } else if (listNum.length == 2) {
          tempNum1 = listNum[0]
          tempNum2 = listNum[1]
        }


        const isSussces1 = arrayNeedPlays1.find(num => num == tempNum1)
        const isSussces2 = arrayNeedPlays2.find(num => num == tempNum2)
        if (isSussces1 && isSussces2) {
          totalNumNeedPlay4 = totalNumNeedPlay4 + 83
          var itemMoney = document.createElement("li");
          itemMoney.classList.add("green");
          itemMoney.textContent = `Thang: ${totalNumNeedPlay4}`;
          totalNumNeedPlay4El.appendChild(itemMoney);
        } else {
          totalNumNeedPlay4 = totalNumNeedPlay4 - 16
          var itemMoney = document.createElement("li");
          itemMoney.classList.add("red");
          itemMoney.textContent = `Thua: ${totalNumNeedPlay4}`;
          totalNumNeedPlay4El.appendChild(itemMoney);
        }
      }
    }

    // kiem tra nhung so trung voi ket qua da ra
    {
      const sameNumber = numbersNeedPlay.find((num) => {
        return num == tempNum;
      });
      if (sameNumber) {



        listOfSameNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });

        handleCalculatorNumber(listOfSameNumber, 'Same number')



        let tam = 0;
        for (let i = allNumbers.length - 2; i >= 0; i--) {
          if (num1 == allNumbers[i]) {
            // console.log("Vi tri thu: ", tam);
            break;
          } else {
            tam++;
          }
        }
      } else {


      }

      const reverseNumber = numbersNeedPlay.find((num) => {
        if (num < 10)
          return num * 10 == tempNum;
        return num.toString().split("").reverse().join("") == tempNum;
      });
      if (reverseNumber) {

        if (moneyLargeNumber < moneyPreSentNumber) {
          moneyLargeNumber = moneyPreSentNumber
          moneyLargeNumberEl.textContent = moneyLargeNumber
        }

        if (tempLargeIndex < tempIndex) {
          tempLargeIndex = tempIndex
          indexLargeTempEl.textContent = tempLargeIndex
        }

        listTempIndex.push(tempIndex)
        // console.log('list Temp Index: ', listTempIndex)

        listIndexNumberMoneyEl.textContent = listTempIndex.join(' | ')

        if (tempIndex < 4) moneyWinlosNumber = moneyWinlosNumber + (99 * tempIndex) - (numbersNeedPlay.length * tempIndex)
        moneyPreSentNumber = 0
        tempIndex = 1
        indexTempEl.textContent = tempIndex
        moneyPreSentNumberEl.textContent = moneyPreSentNumber
        moneyWinlosNumberEl.textContent = moneyWinlosNumber

        listOfReverseNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });

        handleCalculatorNumber(listOfReverseNumber, 'Reverse Number')

      } else {
        if (tempIndex < 4) {
          if (tempIndex * 70 < moneyPreSentNumber) {
            tempIndex = tempIndex + 1
            indexTempEl.textContent = tempIndex
          }

          moneyPreSentNumber = moneyPreSentNumber + (numbersNeedPlay.length * tempIndex)
          moneyWinlosNumber = moneyWinlosNumber - (numbersNeedPlay.length * tempIndex)

          moneyWinlosNumberEl.textContent = moneyWinlosNumber
          moneyPreSentNumberEl.textContent = moneyPreSentNumber
        }
      }

      const lessOneNumber = numbersNeedPlay.find((num) => {
        return num == tempNum + 1;
      });
      if (lessOneNumber) {
        listOfLessOneNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });

        handleCalculatorNumber(listOfLessOneNumber, "Less One")
      }

      const lessTwoNumber = numbersNeedPlay.find((num) => {
        return num == tempNum + 2;
      });
      if (lessTwoNumber) {
        listOfLessTwoNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });
        handleCalculatorNumber(listOfLessTwoNumber, "Less Two")
      }

      const lessTenNumber = numbersNeedPlay.find((num) => {
        return num == tempNum + 10;
      });
      if (lessTenNumber) {
        listOfLessTenNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });
        handleCalculatorNumber(listOfLessTenNumber, "Less Ten")
      }

      const thanOneNumber = numbersNeedPlay.find((num) => {
        return num == tempNum - 1;
      });
      if (thanOneNumber) {
        listOfThanOneNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });
        handleCalculatorNumber(listOfThanOneNumber, 'Than One')
      }

      const thanTwoNumber = numbersNeedPlay.find((num) => {
        return num == tempNum - 2;
      });
      if (thanTwoNumber) {
        listOfThanTwoNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });
        handleCalculatorNumber(listOfThanTwoNumber, "Than Two")
      }

      const thanTenNumber = numbersNeedPlay.find((num) => {
        return num == tempNum - 10;
      });
      if (thanTenNumber) {
        listOfThanTenNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });
        handleCalculatorNumber(listOfThanTenNumber, 'Than Ten')
      }
    }

    listNumberCorrect.innerHTML = "Danh sach index: ";

    // Kiem tra nhung so trung voi so duoi
    if (numbersNeedPlay.length > 0) {
      const isSameNumberAtTag = numbersNeedPlay.find((value) => {
        return String(value).slice(-1) == num1.slice(-1);
      });

      if (!isSameNumberAtTag) {
        totalMoneyTag = totalMoneyTag - numbersNeedPlay.length;
        var itemMoneyTag = document.createElement("li");
        itemMoneyTag.classList.add("red");
        itemMoneyTag.textContent = `Thua: ${totalMoneyTag}`;
        listTagDataEl.appendChild(itemMoneyTag);
      } else {
        totalMoneyTag = totalMoneyTag + (10 - numbersNeedPlay.length);
        var itemMoneyTag = document.createElement("li");
        itemMoneyTag.classList.add("green");
        itemMoneyTag.textContent = `Thang: ${totalMoneyTag}`;
        listTagDataEl.appendChild(itemMoneyTag);
      }
    }

    if (numbersNeedPlay.length == 1) {
      if (isSameNumber(num1, numbersNeedPlay[0])) {
        listOfTaiXiu.push(countSameNumber);
        countSameNumber = 0;
      } else {
        countSameNumber++;
      }
    }

    numbersNeedPlay = [];

    numbers[preventNumber].push(num1);

    // Kiem tra nhung so trung nhau lien tiep nhau
    {
      if (
        numbers[preventNumber][numbers[preventNumber].length - 1] ==
        numbers[preventNumber][numbers[preventNumber].length - 2] &&
        numbers[preventNumber][numbers[preventNumber].length - 2] != undefined
      ) {
        listOfNumberLienTiep.push(numLienTiep);
        listLienTiepEl.textContent = `Danh sach so lien tiep: ${listOfNumberLienTiep.join(
          " | "
        )}`;
        numLienTiep = 0;
      } else {
        numLienTiep++;
        lienTiepEl.textContent = `So trung hien tai: ${numLienTiep}`;
      }
    }

    for (let i = 0; i < numbers[preventNumber].length - 1; i++) {
      if (
        numbers[preventNumber][i] ==
        numbers[preventNumber][numbers[preventNumber].length - 1]
      ) {
        listOfIndexNumberCorrect[numbers[preventNumber].length - 1 - i]++;
        listNumberCorrect.innerHTML += `${numbers[preventNumber].length - 1 - i
          } |`;
      }
    }

    presentNumber = preventNumber;
    preventNumber = num1;

    if (numbers[preventNumber].length >= 30) {
      const newArray = numbers[preventNumber].filter(
        (item, index) => numbers[preventNumber].indexOf(item) === index
      );
      if (newArray.length >= 30) {
        const tempArray = [];
        for (let i = 0; i < 100; i++) {
          const isSame = newArray.find((num) => num == i);
          if (!isSame) {
            tempArray.push(i > 9 ? i : `0${i}`);
          }
        }
        // console.log(`Ky: ${numberTime}`);
        // console.log(tempArray.join(" "));
        // console.log(
        //   "------------------------------------------------------------"
        // );
      }
    }

    for (let i = 0; i < numbers.length; i++) {
      var item = document.createElement("li");
      item.classList.add("item");

      if (i == preventNumber) item.classList.add("isPresentNumber");

      if (i == presentNumber) item.classList.add("isLastNumber");

      let temp = 0;
      if (numbers[i].length > 0) {
        temp = numbers[i].length - 1;
      }

      if (preventNumber === numbers[i][temp] && i != presentNumber) {
        numbersNeedPlay.push(i);
        item.classList.add("isNumberPlay");
      }

      numberPlays.textContent = numbersNeedPlay.join("|");

      probalityOfANummbers[i] = (
        (probalityNumber[i] / totalNumber) *
        100
      ).toFixed(2);
      let listNumber = numbers[i].join(" ");
      item.innerHTML = `${i < 10 ? "0" : ""}${i}: ${probalityNumber[i]
        }| ${listNumber}`;
      listItem.appendChild(item);
    }

    dataAnalysis.appendChild(allNumber);
    dataAnalysis20.appendChild(twentyNumberLast);
    dataAnalysis30.appendChild(thirdtyNumberLast);
  }


  if (title == '') {
    numberTime = getNumberTitle(numberTime);
    titleNumber.textContent = numberTime;
  } else {
    numberTime = parseInt(title)
    titleNumber.textContent = numberTime
  }

  sameNumberEl.innerHTML = listOfSameNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");
  thanOneNumberEl.innerHTML = listOfThanOneNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");
  thanTwoNumberEl.innerHTML = listOfThanTwoNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");
  thanTenNumberEl.innerHTML = listOfThanTenNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");

  lessOneNumberEl.innerHTML = listOfLessOneNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");
  lessTwoNumberEl.innerHTML = listOfLessTwoNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");
  lessTenNumberEl.innerHTML = listOfLessTenNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");
  reverseNumberEl.innerHTML = listOfReverseNumber
    .map((ob) => {
      return `<li>${ob.id} ${ob.time} ${ob.number}</li>`;
    })
    .join("");
  number.value = null;
};

const getListTaiXiu1 = (num) => {
  if (listOfTX1.lastChild != null) {
    if (num < 5) {
      if (tempTX1 == 0) { // gia tri truoc la xiu
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        listOfTX1.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX1.appendChild(itemTX);
        tempTX1 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX1 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX1.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX1.appendChild(itemTX);
        tempTX1 = 1
      }
    }
  } else {
    var itemTX = document.createElement("li");
    var spanItem = document.createElement('span')
    if (num >= 5) {
      spanItem.textContent = 'T'
      itemTX.classList.add('red')
      tempTX1 = 1
    } else {
      spanItem.textContent = 'X'
      itemTX.classList.add('blue')
      tempTX1 = 0
    }
    itemTX.appendChild(spanItem);
    listOfTX1.appendChild(itemTX);
  }

  if (listOfTX1.lastChild) {
    hanldeWithTX(listOfTX1, 'so 1')
    // if (listOfTX1.lastChild.childElementCount == 2) {
    //   numTemp1 = numTemp1 + 1

    //   let tempNum = 0
    //   if (numTemp1 == 4) {
    //     tempNum = 1
    //   } else if (numTemp1 == 5) {
    //     tempNum = 3
    //   } else if (numTemp1 == 6) {
    //     tempNum = 8
    //   }
    //   else if (numTemp1 == 7) {
    //     tempNum = 16
    //   }

    //   if (numTemp1 <= 7 && numTemp1 >= 4) {
    //     numberNeedPlay1.textContent = `${listOfTX1.lastChild.lastChild.textContent} x ${tempNum}`
    //   } else if (numTemp1 == 8) {
    //     totalMoneyNum1 = totalMoneyNum1 - 28
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("red");
    //     itemMoney.textContent = `Thua: ${totalMoneyNum1}`;
    //     numCorrect1.appendChild(itemMoney);
    //   }
    // } else if (listOfTX1.lastChild.childElementCount == 3) {
    //   if (numTemp1 <= 3 || numTemp1 > 7) {
    //     numTemp1 = 0
    //   } else {
    //     if (numTemp1 == 4) {
    //       totalMoneyNum1 = totalMoneyNum1 + 1
    //     } else if (numTemp1 == 5) {
    //       totalMoneyNum1 = totalMoneyNum1 + 2

    //     } else if (numTemp1 == 6) {
    //       totalMoneyNum1 = totalMoneyNum1 + 4
    //     } else if (numTemp1 == 7) {
    //       totalMoneyNum1 = totalMoneyNum1 + 4
    //     }
    //     numTemp1 = 0
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("green");
    //     itemMoney.textContent = `Thang: ${totalMoneyNum1}`;
    //     numCorrect1.appendChild(itemMoney);

    //   }
    //   numberNeedPlay1.textContent = ''

    // } else if (listOfTX1.lastChild.childElementCount == 1) {
    //   numberNeedPlay1.textContent = ''
    // }

  }
}

const getListTaiXiu2 = (num) => {
  if (listOfTX2.lastChild != null) {
    if (num < 5) {
      if (tempTX2 == 0) { // gia tri truoc la xiu
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        listOfTX2.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX2.appendChild(itemTX);
        tempTX2 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX2 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX2.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX2.appendChild(itemTX);
        tempTX2 = 1
      }
    }
  } else {
    var itemTX = document.createElement("li");
    var spanItem = document.createElement('span')
    if (num >= 5) {
      spanItem.textContent = 'T'
      itemTX.classList.add('red')
      tempTX2 = 1
    } else {
      spanItem.textContent = 'X'
      itemTX.classList.add('blue')
      tempTX2 = 0
    }
    itemTX.appendChild(spanItem);
    listOfTX2.appendChild(itemTX);
  }

  if (listOfTX2.lastChild) {
    hanldeWithTX(listOfTX2, 'so 2')
    // if (listOfTX2.lastChild.childElementCount == 2) {
    //   numTemp2++
    //   let tempNum = 0
    //   if (numTemp2 == 4) {
    //     tempNum = 1
    //   } else if (numTemp2 == 5) {
    //     tempNum = 3
    //   } else if (numTemp2 == 6) {
    //     tempNum = 8
    //   } else if (numTemp2 == 7) {
    //     tempNum = 16
    //   }

    //   if (numTemp2 <= 7 && numTemp2 >= 4) {
    //     numberNeedPlay2.textContent = `${listOfTX2.lastChild.lastChild.textContent} x ${tempNum}`
    //   } else if (numTemp2 == 8) {
    //     totalMoneyNum2 = totalMoneyNum2 - 28
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("red");
    //     itemMoney.textContent = `Thua: ${totalMoneyNum2}`;
    //     numCorrect2.appendChild(itemMoney);
    //   }
    // } else if (listOfTX2.lastChild.childElementCount == 3) {
    //   if (numTemp2 <= 3 || numTemp2 > 7) {
    //     numTemp2 = 0
    //   } else {
    //     if (numTemp2 == 4) {
    //       totalMoneyNum2 = totalMoneyNum2 + 1
    //     } else if (numTemp2 == 5) {
    //       totalMoneyNum2 = totalMoneyNum2 + 2

    //     } else if (numTemp2 == 6) {
    //       totalMoneyNum2 = totalMoneyNum2 + 4
    //     } else if (numTemp2 == 7) {
    //       totalMoneyNum2 = totalMoneyNum2 + 4
    //     }
    //     numTemp2 = 0
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("green");
    //     itemMoney.textContent = `Thang: ${totalMoneyNum2}`;
    //     numCorrect2.appendChild(itemMoney);

    //   }
    //   numberNeedPlay2.textContent = ''

    // } else if (listOfTX2.lastChild.childElementCount == 1) {
    //   numberNeedPlay2.textContent = ''
    // }

  }
}

const getListTaiXiu3 = (num) => {
  if (listOfTX3.lastChild != null) {
    if (num < 5) {
      if (tempTX3 == 0) { // gia tri truoc la xiu
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        listOfTX3.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX3.appendChild(itemTX);
        tempTX3 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX3 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX3.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX3.appendChild(itemTX);
        tempTX3 = 1
      }
    }
  } else {
    var itemTX = document.createElement("li");
    var spanItem = document.createElement('span')
    if (num >= 5) {
      spanItem.textContent = 'T'
      itemTX.classList.add('red')
      tempTX3 = 1
    } else {
      spanItem.textContent = 'X'
      itemTX.classList.add('blue')
      tempTX3 = 0
    }
    itemTX.appendChild(spanItem);
    listOfTX3.appendChild(itemTX);
  }

  if (listOfTX3.lastChild) {
    hanldeWithTX(listOfTX3, 'so 3')
    // if (listOfTX3.lastChild.childElementCount == 2) {
    //   numTemp3++
    //   let tempNum = 0
    //   if (numTemp3 == 4) {
    //     tempNum = 1
    //   } else if (numTemp3 == 5) {
    //     tempNum = 3
    //   } else if (numTemp3 == 6) {
    //     tempNum = 8
    //   } else if (numTemp3 == 7) {
    //     tempNum = 16
    //   }

    //   if (numTemp3 <= 7 && numTemp3 >= 4) {
    //     numberNeedPlay3.textContent = `${listOfTX3.lastChild.lastChild.textContent} x ${tempNum}`
    //   } else if (numTemp3 == 8) {
    //     totalMoneyNum3 = totalMoneyNum3 - 28
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("red");
    //     itemMoney.textContent = `Thua: ${totalMoneyNum3}`;
    //     numCorrect3.appendChild(itemMoney);
    //   }
    // } else if (listOfTX3.lastChild.childElementCount == 3) {
    //   if (numTemp3 <= 3 || numTemp3 > 7) {
    //     numTemp3 = 0
    //   } else {
    //     if (numTemp3 == 4) {
    //       totalMoneyNum3 = totalMoneyNum3 + 1
    //     } else if (numTemp3 == 5) {
    //       totalMoneyNum3 = totalMoneyNum3 + 2

    //     } else if (numTemp3 == 6) {
    //       totalMoneyNum3 = totalMoneyNum3 + 4
    //     } else if (numTemp3 == 7) {
    //       totalMoneyNum3 = totalMoneyNum3 + 4
    //     }
    //     numTemp3 = 0
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("green");
    //     itemMoney.textContent = `Thang: ${totalMoneyNum3}`;
    //     numCorrect3.appendChild(itemMoney);

    //   }
    //   numberNeedPlay3.textContent = ''

    // } else if (listOfTX3.lastChild.childElementCount == 1) {
    //   numberNeedPlay3.textContent = ''
    // }

  }
}

const getListTaiXiu4 = (num) => {
  if (listOfTX4.lastChild != null) {
    if (num < 5) {
      if (tempTX4 == 0) { // gia tri truoc la xiu
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        listOfTX4.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX4.appendChild(itemTX);
        tempTX4 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX4 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX4.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX4.appendChild(itemTX);
        tempTX4 = 1
      }
    }
  } else {
    var itemTX = document.createElement("li");
    var spanItem = document.createElement('span')
    if (num >= 5) {
      spanItem.textContent = 'T'
      itemTX.classList.add('red')
      tempTX4 = 1
    } else {
      spanItem.textContent = 'X'
      itemTX.classList.add('blue')
      tempTX4 = 0
    }
    itemTX.appendChild(spanItem);
    listOfTX4.appendChild(itemTX);
  }
  //xu ly o day cung dc
  if (listOfTX4.lastChild) {
    hanldeWithTX(listOfTX4, 'so 4')
    // if (listOfTX4.lastChild.childElementCount == 2) {
    //   numTemp4++

    //   let tempNum = 0
    //   if (numTemp4 == 4) {
    //     tempNum = 1
    //   } else if (numTemp4 == 5) {
    //     tempNum = 3
    //   } else if (numTemp4 == 6) {
    //     tempNum = 8
    //   } else if (numTemp4 == 7) {
    //     tempNum = 16
    //   }

    //   if (numTemp4 <= 7 && numTemp4 >= 4) {
    //     numberNeedPlay4.textContent = `${listOfTX4.lastChild.lastChild.textContent} x ${tempNum}`
    //   } else if (numTemp4 == 8) {
    //     totalMoneyNum4 = totalMoneyNum4 - 28
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("red");
    //     itemMoney.textContent = `Thua: ${totalMoneyNum4}`;
    //     numCorrect4.appendChild(itemMoney);
    //   }
    // } else if (listOfTX4.lastChild.childElementCount == 3) {
    //   if (numTemp4 <= 3 || numTemp4 > 7) {
    //     numTemp4 = 0
    //   } else {
    //     if (numTemp4 == 4) {
    //       totalMoneyNum4 = totalMoneyNum4 + 1
    //     } else if (numTemp4 == 5) {
    //       totalMoneyNum4 = totalMoneyNum4 + 2

    //     } else if (numTemp4 == 6) {
    //       totalMoneyNum4 = totalMoneyNum4 + 4
    //     } else if (numTemp4 == 7) {
    //       totalMoneyNum4 = totalMoneyNum4 + 4
    //     }
    //     numTemp4 = 0
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("green");
    //     itemMoney.textContent = `Thang: ${totalMoneyNum4}`;
    //     numCorrect4.appendChild(itemMoney);

    //   }
    //   numberNeedPlay4.textContent = ''

    // } else if (listOfTX4.lastChild.childElementCount == 1) {
    //   numberNeedPlay4.textContent = ''
    // }

  }
}


const getListTaiXiu5 = (num) => {
  if (listOfTX5.lastChild != null) {
    if (num < 5) {
      if (tempTX5 == 0) { // gia tri truoc la xiu
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        listOfTX5.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX5.appendChild(itemTX);
        tempTX5 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX5 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX5.lastChild.appendChild(spanItem)
      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX5.appendChild(itemTX);
        tempTX5 = 1
      }
    }
  } else {
    var itemTX = document.createElement("li");
    var spanItem = document.createElement('span')
    if (num >= 5) {
      spanItem.textContent = 'T'
      itemTX.classList.add('red')
      tempTX5 = 1
    } else {
      spanItem.textContent = 'X'
      itemTX.classList.add('blue')
      tempTX5 = 0
    }
    itemTX.appendChild(spanItem);
    listOfTX5.appendChild(itemTX);
  }

  if (listOfTX5.lastChild) {
    hanldeWithTX(listOfTX5, 'so 5')
    // if (listOfTX5.lastChild.childElementCount == 2) {
    //   numTemp5++

    //   let tempNum = 0
    //   if (numTemp5 == 4) {
    //     tempNum = 1
    //   } else if (numTemp5 == 5) {
    //     tempNum = 3
    //   } else if (numTemp5 == 6) {
    //     tempNum = 8
    //   } else if (numTemp5 == 7) {
    //     tempNum = 16
    //   }

    //   if (numTemp5 <= 7 && numTemp5 >= 4) {
    //     numberNeedPlay5.textContent = `${listOfTX5.lastChild.lastChild.textContent} x ${tempNum}`
    //   } else if (numTemp5 == 8) {
    //     totalMoneyNum5 = totalMoneyNum5 - 28
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("red");
    //     itemMoney.textContent = `Thua: ${totalMoneyNum5}`;
    //     numCorrect5.appendChild(itemMoney);
    //   }
    // } else if (listOfTX5.lastChild.childElementCount == 3) {
    //   if (numTemp5 <= 3 || numTemp5 > 7) {
    //     numTemp5 = 0
    //   } else {
    //     if (numTemp5 == 4) {
    //       totalMoneyNum5 = totalMoneyNum5 + 1
    //     } else if (numTemp5 == 5) {
    //       totalMoneyNum5 = totalMoneyNum5 + 2

    //     } else if (numTemp5 == 6) {
    //       totalMoneyNum5 = totalMoneyNum5 + 4
    //     } else if (numTemp5 == 7) {
    //       totalMoneyNum5 = totalMoneyNum5 + 4
    //     }
    //     numTemp5 = 0
    //     var itemMoney = document.createElement("li");
    //     itemMoney.classList.add("green");
    //     itemMoney.textContent = `Thang: ${totalMoneyNum5}`;
    //     numCorrect5.appendChild(itemMoney);

    //   }
    //   numberNeedPlay5.textContent = ''

    // } else if (listOfTX5.lastChild.childElementCount == 1) {
    //   numberNeedPlay5.textContent = ''
    // }

  }
}



form.onsubmit = (e) => {
  e.preventDefault();

  if (typeof number.value != "undefined" && number.value.length > 0) {
    if (number.value.length == 1) {
      getListTaiXiu5(parseInt(number.value))
    } else {
      let listNumber45 = number.value.split('')
      getListTaiXiu4(parseInt(listNumber45[0]))
      getListTaiXiu5(parseInt(listNumber45[1]))
    }

    mainFn(number.value);
  }
};

form2.onsubmit = (e) => {
  e.preventDefault();

  const numberedArray = listNumbered.value.split(" ");
  numberedArray.forEach((num1) => {
    if (num1.length == 1) {
      getListTaiXiu5(parseInt(num1))
    } else {
      let listNumber45 = num1.split('')
      getListTaiXiu4(parseInt(listNumber45[0]))
      getListTaiXiu5(parseInt(listNumber45[1]))
    }

    mainFn(num1);

  });
};

