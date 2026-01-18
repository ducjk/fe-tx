
const number = document.querySelector(".number");

const form = document.querySelector("#form-1");
const listItem = document.querySelector(".list-item");
const startPlay = document.querySelector(".start-play");
const numberPlays = document.querySelector(".number-play");
const listNumberPlays = document.querySelector(".number-plays");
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

const getDatas500 = document.querySelector(".get-datas500");
const getDatas1000 = document.querySelector(".get-datas1000");
const getDatas2000 = document.querySelector(".get-datas2000");
const deleteData = document.querySelector(".delete-datas");


const sameNumberEl = document.querySelector(".same-number");
const thanOneNumberEl = document.querySelector(".than-one-number");
const thanTwoNumberEl = document.querySelector(".than-two-number");
const thanTenNumberEl = document.querySelector(".than-ten-number");

const lessOneNumberEl = document.querySelector(".less-one-number");
const lessTwoNumberEl = document.querySelector(".less-two-number");
const lessTenNumberEl = document.querySelector(".less-ten-number");
const reverseNumberEl = document.querySelector(".reverse-number");
const gap2NumberEl = document.querySelector(".gap2-number");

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

let totalNumNeedPlay = 0


const moneyPreSentNumberEl = document.querySelector('.money-present-number')
const moneyLargeNumberEl = document.querySelector('.money-large-number')
const moneyWinlosNumberEl = document.querySelector('.money-winlose-number')

const indexTempEl = document.querySelector('.index-number-money')
const indexLargeTempEl = document.querySelector('.index-large-number-money')
const listIndexNumberMoneyEl = document.querySelector('.list-index-number-money')

const ctx = document.getElementById('myChart');

const checkboxes = document.querySelectorAll('input[type="checkbox"]');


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
let totalMoneyNum8 = 0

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
let listOfGap2Number = [];
let listOfNumberNeedPlayAndNum = [];
let numberCorrects = []
let numberInCorrects = []

for (let i = 0; i < 100; i++) {
  numbers[i] = new Array();
  numberCorrects[i] = new Array();
  numberInCorrects[i] = new Array();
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
let startPlaying = false
let indexNumber = -1


let numbersNeedPlays = [];

let totalOfNumber4 = 0
let totalOfNumber5 = 0
let tamNum1 = -1
let tamNum2 = -1
let tamNum3 = -1
let tamNum4 = -1
let tamNum5 = -1

let listOfCorrectThree = [
  {
    name: 'Same number',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
  {
    name: 'Less one',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
  {
    name: 'Less two',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
  {
    name: 'Less ten',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
  {
    name: 'Than one',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
  {
    name: 'Than two',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
  {
    name: 'Than ten',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
  {
    name: 'Reverse number',
    isPlay: -1,
    totalBet: 0,
    totalWin: 0,
    playing: false
  },
]

let listOfNumberNeedPlay = [
  {
    name: 'Same number',
    isPlay: -1,
  },
  {
    name: 'Than one',
    isPlay: -1,
  },
  {
    name: 'Than two',
    isPlay: -1,
  },
  {
    name: 'Than ten',
    isPlay: -1,
  },
  {
    name: 'Less one',
    isPlay: -1,
  },
  {
    name: 'Less two',
    isPlay: -1,
  },
  {
    name: 'Less ten',
    isPlay: -1,
  },
  {
    name: 'Reverse number',
    isPlay: -1,
  },
  {
    name: 'Gap 2 number',
    isPlay: -1,
  },
  {
    name: 'Send tele',
    isPlay: -1,
  },
  {
    name: 'Send auto',
    isPlay: -1,
  },
]

let totalListSameNumber = 0

let listNumberDeDacBiet4 = []
let listNumberDeDacBiet5 = []

let listOfNumber4 = []
let listOfNumber5 = []

let prevTitle = '0'

let totalNumberNeedPlay = 0
let totalNumerPlayWithTable = 0

let checkThangHayThua = -1
let tongSoThang = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
let tongSoThua = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]

let isPlay5 = false
let isPlay4 = false
let isPlay3 = false
let isPlay2 = false
let isPlay1 = false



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

const returnTime = (num) => {
  const time = convertNumberToTime(num)
  return time.split(':')[0]
}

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

const handleGetData = async (apiURL) => {
  try {
    const response = await fetch(apiURL);
    const data = await response.json();
    return data; // <-- Trả về đúng dữ liệu
  } catch (error) {
    console.error('Error:', error);
    return null;
  }
};


checkboxes.forEach(checkbox => {
  checkbox.addEventListener('change', function () {
    const optionName = this.dataset.name;

    if (this.checked) {
      switch (optionName) {
        case 'same-number':
          listOfNumberNeedPlay[0].isPlay = 1
          break;
        case 'than-one-number':
          listOfNumberNeedPlay[1].isPlay = 1
          break;
        case 'than-two-number':
          listOfNumberNeedPlay[2].isPlay = 1
          break;
        case 'than-ten-number':
          listOfNumberNeedPlay[3].isPlay = 1
          break;
        case 'less-one-number':
          listOfNumberNeedPlay[4].isPlay = 1
          break;
        case 'less-two-number':
          listOfNumberNeedPlay[5].isPlay = 1
          break;
        case 'less-ten-number':
          listOfNumberNeedPlay[6].isPlay = 1
          break;
        case 'reverse-number':
          listOfNumberNeedPlay[7].isPlay = 1
          break;
        case 'gap2-number':
          listOfNumberNeedPlay[8].isPlay = 1
          break;
        case 'send-tele':
          listOfNumberNeedPlay[9].isPlay = 1
          break;
        case 'send-auto':
          listOfNumberNeedPlay[10].isPlay = 1
          break;
        default:
          break;
      }
    } else {
      switch (optionName) {
        case 'same-number':
          listOfNumberNeedPlay[0].isPlay = -1
          break;
        case 'than-one-number':
          listOfNumberNeedPlay[1].isPlay = -1
          break;
        case 'than-two-number':
          listOfNumberNeedPlay[2].isPlay = -1
          break;
        case 'than-ten-number':
          listOfNumberNeedPlay[3].isPlay = -1
          break;
        case 'less-one-number':
          listOfNumberNeedPlay[4].isPlay = -1
          break;
        case 'less-two-number':
          listOfNumberNeedPlay[5].isPlay = -1
          break;
        case 'less-ten-number':
          listOfNumberNeedPlay[6].isPlay = -1
          break;
        case 'reverse-number':
          listOfNumberNeedPlay[7].isPlay = -1
          break;
        case 'gap2-number':
          listOfNumberNeedPlay[8].isPlay = -1
          break;
        case 'send-tele':
          listOfNumberNeedPlay[9].isPlay = -1
          break;
        case 'send-auto':
          listOfNumberNeedPlay[10].isPlay = -1
          break;
        default:
          break;
      }
    }

  });
});

const handlerSendTele = async (data) => {
  let datas = await handleGetData(`http://localhost:3002/play?title=${data}`)
}

const handlerSendAuto = async (numOf, taiXiu, amount) => {
  let datas = await handleGetData(`http://localhost:3005/play?numof=${numOf}&taixiu=${taiXiu}&amount=${amount}`)
}

const handleRenderMultiData = (datas) => {
  datas.forEach(data => {
    if (prevTitle == 0)
      console.log(data.title)
    if (prevTitle != data.title) {
      prevTitle = data.title
      let num = parseInt(data.number.slice(-2)).toString()
      let num1 = data.number.split('')[0]
      let num2 = data.number.split('')[1]
      let num3 = data.number.split('')[2]
      let num4 = data.number.split('')[3]
      let num5 = data.number.split('')[4]

      handleCalculatorNumber4(num1, num2, num3, num4, num5)

      mainFn(num, data.title)
      getListTaiXiu1(num1)
      getListTaiXiu2(num2)
      getListTaiXiu3(num3)
      getListTaiXiu4(num4)
      getListTaiXiu5(num5)
      number.value = num
    }
  })
}

const handleTxThan8 = (listOfTX, num, number) => {
  if (listOfTX.childElementCount > 11) {
    const lastChildEl = listOfTX.lastChild
    const prevlastChildEl1 = lastChildEl.previousElementSibling
    const prevlastChildEl2 = prevlastChildEl1.previousElementSibling
    const prevlastChildEl3 = prevlastChildEl2.previousElementSibling
    const prevlastChildEl4 = prevlastChildEl3.previousElementSibling
    const prevlastChildEl5 = prevlastChildEl4.previousElementSibling
    const prevlastChildEl6 = prevlastChildEl5.previousElementSibling
    const prevlastChildEl7 = prevlastChildEl6.previousElementSibling
    const prevlastChildEl8 = prevlastChildEl7.previousElementSibling
    const prevlastChildEl9 = prevlastChildEl8.previousElementSibling

    if ((lastChildEl.childElementCount == 1 && prevlastChildEl1.childElementCount == 2 && prevlastChildEl2.childElementCount == 3 && prevlastChildEl3.childElementCount >= 3) ||
      (lastChildEl.childElementCount == 3 && prevlastChildEl1.childElementCount == 2 && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount >= 3)) {
      console.log('zo danh may ', num);
      audio.play();
      if (listOfNumberNeedPlay[9].isPlay == 1) handlerSendTele(`Zo danh may ${num} ${numberTime}`)

    } else if (((prevlastChildEl1.childElementCount == 1 && prevlastChildEl2.childElementCount == 2 && prevlastChildEl3.childElementCount == 3 && prevlastChildEl4.childElementCount >= 3) ||
      (prevlastChildEl1.childElementCount == 3 && prevlastChildEl2.childElementCount == 2 && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount >= 3)) && lastChildEl.childElementCount == 2) {
      totalMoneyNum8 = totalMoneyNum8 + 1
      console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
      if (listOfNumberNeedPlay[9].isPlay == 1) handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)
      lastChildEl.lastChild.classList.add('highlight-win')



    } else if (((prevlastChildEl1.childElementCount == 1 && prevlastChildEl2.childElementCount == 2 && prevlastChildEl3.childElementCount == 3 && prevlastChildEl4.childElementCount >= 3) ||
      (prevlastChildEl1.childElementCount == 3 && prevlastChildEl2.childElementCount == 2 && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount >= 3)) && lastChildEl.childElementCount == 1) {
      if (listOfNumberNeedPlay[9].isPlay == 1) {
        handlerSendTele(`Danh x1 ${num} ${numberTime}`)
      }
      console.log(`Danh x1 ${num} ${numberTime}`);
      
      if (listOfNumberNeedPlay[10].isPlay == 1) {
        handlerSendAuto(num, `${number >= 5 ? 'tai' : 'xiu'}`, 1000)
      }

    } else if (((prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 2 && prevlastChildEl4.childElementCount == 3 && prevlastChildEl5.childElementCount >= 3) ||
      (prevlastChildEl2.childElementCount == 3 && prevlastChildEl3.childElementCount == 2 && prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount >= 3)) && lastChildEl.childElementCount == 2
      && prevlastChildEl1.childElementCount == 1) {
      totalMoneyNum8 = totalMoneyNum8 + 2
      console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
      if (listOfNumberNeedPlay[9].isPlay == 1) handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)

      lastChildEl.lastChild.classList.add('highlight-win')
    } else if (((prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 2 && prevlastChildEl4.childElementCount == 3 && prevlastChildEl5.childElementCount >= 3) ||
      (prevlastChildEl2.childElementCount == 3 && prevlastChildEl3.childElementCount == 2 && prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount >= 3)) && lastChildEl.childElementCount == 1
      && prevlastChildEl1.childElementCount == 1) {
      if (listOfNumberNeedPlay[9].isPlay == 1) {
        handlerSendTele(`Danh x3 ${num} ${numberTime}`)
      }
      console.log(`Danh x3 ${num} ${numberTime}`);

      if (listOfNumberNeedPlay[10].isPlay == 1) {
        handlerSendAuto(num, `${number >= 5 ? 'tai' : 'xiu'}`, 3000)
      }

    } else if (((prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 2 && prevlastChildEl5.childElementCount == 3 && prevlastChildEl6.childElementCount >= 3) ||
      (prevlastChildEl3.childElementCount == 3 && prevlastChildEl4.childElementCount == 2 && prevlastChildEl5.childElementCount == 1 && prevlastChildEl6.childElementCount >= 3)) && lastChildEl.childElementCount == 2
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1) {
      totalMoneyNum8 = totalMoneyNum8 + 4
      console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
      if (listOfNumberNeedPlay[9].isPlay == 1) handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)

      lastChildEl.lastChild.classList.add('highlight-win')
    } else if (((prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 2 && prevlastChildEl5.childElementCount == 3 && prevlastChildEl6.childElementCount >= 3) ||
      (prevlastChildEl3.childElementCount == 3 && prevlastChildEl4.childElementCount == 2 && prevlastChildEl5.childElementCount == 1 && prevlastChildEl6.childElementCount >= 3)) && lastChildEl.childElementCount == 1
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1) {
      if (listOfNumberNeedPlay[9].isPlay == 1) {
        handlerSendTele(`Danh x8 ${num} ${numberTime}`)
      }
      console.log(`Danh x8 ${num} ${numberTime}`);

      if (listOfNumberNeedPlay[10].isPlay == 1) {
        handlerSendAuto(num, `${number >= 5 ? 'tai' : 'xiu'}`, 8000)
      }

    } else if (((prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount == 2 && prevlastChildEl6.childElementCount == 3 && prevlastChildEl7.childElementCount >= 3) ||
      (prevlastChildEl4.childElementCount == 3 && prevlastChildEl5.childElementCount == 2 && prevlastChildEl6.childElementCount == 1 && prevlastChildEl7.childElementCount >= 3)) && lastChildEl.childElementCount == 2
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl3.childElementCount == 1) {
      totalMoneyNum8 = totalMoneyNum8 + 8
      console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
      if (listOfNumberNeedPlay[9].isPlay == 1) if (listOfNumberNeedPlay[9].isPlay == 1) handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)

      lastChildEl.lastChild.classList.add('highlight-win')
    } else if (((prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount == 2 && prevlastChildEl6.childElementCount == 3 && prevlastChildEl7.childElementCount >= 3) ||
      (prevlastChildEl4.childElementCount == 3 && prevlastChildEl5.childElementCount == 2 && prevlastChildEl6.childElementCount == 1 && prevlastChildEl7.childElementCount >= 3)) && lastChildEl.childElementCount == 1
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl3.childElementCount == 1) {
      if (listOfNumberNeedPlay[9].isPlay == 1) {
        handlerSendTele(`Danh x20 ${num} ${numberTime}`)
      }
      console.log(`Danh x20 ${num} ${numberTime}`);

      if (listOfNumberNeedPlay[10].isPlay == 1) {
        handlerSendAuto(num, `${number >= 5 ? 'tai' : 'xiu'}`, 20000)
      }
    } else if (((prevlastChildEl5.childElementCount == 1 && prevlastChildEl6.childElementCount == 2 && prevlastChildEl7.childElementCount == 3 && prevlastChildEl8.childElementCount >= 3) ||
      (prevlastChildEl5.childElementCount == 3 && prevlastChildEl6.childElementCount == 2 && prevlastChildEl7.childElementCount == 1 && prevlastChildEl8.childElementCount >= 3)) && lastChildEl.childElementCount == 2
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1) {

      totalMoneyNum8 = totalMoneyNum8 + 8
      console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
      if (listOfNumberNeedPlay[9].isPlay == 1) handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)
      lastChildEl.lastChild.classList.add('highlight-win')


    } else if (((prevlastChildEl5.childElementCount == 1 && prevlastChildEl6.childElementCount == 2 && prevlastChildEl7.childElementCount == 3 && prevlastChildEl8.childElementCount >= 3) ||
      (prevlastChildEl5.childElementCount == 3 && prevlastChildEl6.childElementCount == 2 && prevlastChildEl7.childElementCount == 1 && prevlastChildEl8.childElementCount >= 3)) && lastChildEl.childElementCount == 1
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1) {

      if (listOfNumberNeedPlay[9].isPlay == 1) {
        handlerSendTele(`Danh x40 ${num} ${numberTime}`)
      }
      console.log(`Danh x40 ${num} ${numberTime}`);

      if (listOfNumberNeedPlay[10].isPlay == 1) {
        handlerSendAuto(num, `${number >= 5 ? 'tai' : 'xiu'}`, 40000)
      }

    } else if (((prevlastChildEl6.childElementCount == 1 && prevlastChildEl7.childElementCount == 2 && prevlastChildEl8.childElementCount == 3 && prevlastChildEl9.childElementCount >= 3) ||
      (prevlastChildEl6.childElementCount == 3 && prevlastChildEl7.childElementCount == 2 && prevlastChildEl8.childElementCount == 1 && prevlastChildEl9.childElementCount >= 3)) && lastChildEl.childElementCount == 1
      && prevlastChildEl2.childElementCount == 1 && prevlastChildEl5.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
      && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1) {

      totalMoneyNum8 = totalMoneyNum8 - 72
      console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
      if (listOfNumberNeedPlay[9].isPlay == 1) handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)
      lastChildEl.lastChild.classList.add('highlight-lose')


    }
  }
}



// const handleTxThan8 = (listOfTX, num) => {
//   if (listOfTX.childElementCount > 11) {
//     const lastChildEl = listOfTX.lastChild
//     const prevlastChildEl1 = lastChildEl.previousElementSibling
//     const prevlastChildEl2 = prevlastChildEl1.previousElementSibling
//     const prevlastChildEl3 = prevlastChildEl2.previousElementSibling
//     const prevlastChildEl4 = prevlastChildEl3.previousElementSibling
//     const prevlastChildEl5 = prevlastChildEl4.previousElementSibling
//     const prevlastChildEl6 = prevlastChildEl5.previousElementSibling
//     const prevlastChildEl7 = prevlastChildEl6.previousElementSibling
//     const prevlastChildEl8 = prevlastChildEl7.previousElementSibling
//     const prevlastChildEl9 = prevlastChildEl8.previousElementSibling

//     if (
//       (lastChildEl.childElementCount == 3 && prevlastChildEl1.childElementCount == 2 && prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount >= 3)) {
//       console.log('zo danh may ', num);
//       audio.play();
//       // handlerSendTele(`Zo danh may ${num} ${numberTime}`)

//     } else if ((
//       (prevlastChildEl1.childElementCount == 3 && prevlastChildEl2.childElementCount == 2 && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount >= 3)) && lastChildEl.childElementCount == 2) {
//       totalMoneyNum8 = totalMoneyNum8 + 1
//       console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
//       // handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)
//       lastChildEl.lastChild.classList.add('highlight-win')



//     } else if ((
//       (prevlastChildEl2.childElementCount == 3 && prevlastChildEl3.childElementCount == 2 && prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount >= 3)) && lastChildEl.childElementCount == 2
//       && prevlastChildEl1.childElementCount == 1) {
//       totalMoneyNum8 = totalMoneyNum8 + 2
//       console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
//       // handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)

//       lastChildEl.lastChild.classList.add('highlight-win')
//     } else if ((
//       (prevlastChildEl3.childElementCount == 3 && prevlastChildEl4.childElementCount == 2 && prevlastChildEl5.childElementCount == 1 && prevlastChildEl6.childElementCount >= 3)) && lastChildEl.childElementCount == 2
//       && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1) {
//       totalMoneyNum8 = totalMoneyNum8 + 4
//       console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
//       //  handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)

//       lastChildEl.lastChild.classList.add('highlight-win')
//     } else if ((
//       (prevlastChildEl4.childElementCount == 3 && prevlastChildEl5.childElementCount == 2 && prevlastChildEl6.childElementCount == 1 && prevlastChildEl7.childElementCount >= 3)) && lastChildEl.childElementCount == 2
//       && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
//       && prevlastChildEl3.childElementCount == 1) {
//       totalMoneyNum8 = totalMoneyNum8 + 6
//       console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
//       // handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)

//       lastChildEl.lastChild.classList.add('highlight-win')
//     } else if ((
//       (prevlastChildEl5.childElementCount == 3 && prevlastChildEl6.childElementCount == 2 && prevlastChildEl7.childElementCount == 1 && prevlastChildEl8.childElementCount >= 3)) && lastChildEl.childElementCount == 1
//       && prevlastChildEl2.childElementCount == 1 && prevlastChildEl1.childElementCount == 1
//       && prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1) {

//       totalMoneyNum8 = totalMoneyNum8 - 32
//       console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum8)
//       // handlerSendTele(`Thang ${convertNumberToTime(numberTime)} Total ${num}:  ${totalMoneyNum8}`)
//       lastChildEl.lastChild.classList.add('highlight-lose')


//     }
//   }
// }


// const hanldeWithTX = (listOfTX, num) => {
//   if (listOfTX.childElementCount > 12) {
//     const lastChildEl = listOfTX.lastChild
//     const prevlastChildEl1 = lastChildEl.previousElementSibling
//     const prevlastChildEl2 = prevlastChildEl1.previousElementSibling
//     const prevlastChildEl3 = prevlastChildEl2.previousElementSibling
//     const prevlastChildEl4 = prevlastChildEl3.previousElementSibling
//     const prevlastChildEl5 = prevlastChildEl4.previousElementSibling
//     const prevlastChildEl6 = prevlastChildEl5.previousElementSibling
//     const prevlastChildEl7 = prevlastChildEl6.previousElementSibling
//     const prevlastChildEl8 = prevlastChildEl7.previousElementSibling
//     const prevlastChildEl9 = prevlastChildEl8.previousElementSibling
//     const prevlastChildEl10 = prevlastChildEl9.previousElementSibling
//     const prevlastChildEl11 = prevlastChildEl10.previousElementSibling


//     {
//       if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1 &&
//         prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 &&
//         prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount >= 2 &&
//         prevlastChildEl6.childElementCount == 1 && prevlastChildEl7.childElementCount == 1 &&
//         prevlastChildEl8.childElementCount == 1 && prevlastChildEl9.childElementCount == 1 &&
//         prevlastChildEl10.childElementCount > 1) {
//         totalMoneyNum4 = totalMoneyNum4 + 8
//         console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum4)
//         lastChildEl.lastChild.classList.add('highlight-win')
//       }
//       else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount >= 2 &&
//         prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 &&
//         prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount == 1 &&
//         prevlastChildEl6.childElementCount > 1) {
//         totalMoneyNum4 = totalMoneyNum4 + 1
//         console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum4)
//         lastChildEl.lastChild.classList.add('highlight-win')


//       } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1 &&
//         prevlastChildEl2.childElementCount >= 2 &&
//         prevlastChildEl3.childElementCount == 1 && prevlastChildEl4.childElementCount == 1 &&
//         prevlastChildEl5.childElementCount == 1 && prevlastChildEl6.childElementCount == 1 &&
//         prevlastChildEl7.childElementCount > 1) {
//         totalMoneyNum4 = totalMoneyNum4 + 2
//         console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum4)
//         lastChildEl.lastChild.classList.add('highlight-win')

//       } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1 &&
//         prevlastChildEl2.childElementCount == 1 &&
//         prevlastChildEl3.childElementCount >= 2 &&
//         prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount == 1 &&
//         prevlastChildEl6.childElementCount == 1 && prevlastChildEl7.childElementCount == 1 &&
//         prevlastChildEl8.childElementCount > 1) {
//         totalMoneyNum4 = totalMoneyNum4 + 4
//         console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum4)
//         lastChildEl.lastChild.classList.add('highlight-win')

//       } else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1 &&
//         prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 &&
//         prevlastChildEl4.childElementCount >= 2 &&
//         prevlastChildEl5.childElementCount == 1 && prevlastChildEl6.childElementCount == 1 &&
//         prevlastChildEl7.childElementCount == 1 && prevlastChildEl8.childElementCount == 1 &&
//         prevlastChildEl9.childElementCount > 1) {
//         totalMoneyNum4 = totalMoneyNum4 + 8
//         console.log(`Thang ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum4)
//         lastChildEl.lastChild.classList.add('highlight-win')

//       } else if (lastChildEl.childElementCount == 1 && prevlastChildEl1.childElementCount == 1 &&
//         prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 &&
//         prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount == 1 &&
//         prevlastChildEl6.childElementCount >= 2 &&
//         prevlastChildEl7.childElementCount == 1 && prevlastChildEl8.childElementCount == 1 &&
//         prevlastChildEl9.childElementCount == 1 && prevlastChildEl10.childElementCount == 1 &&
//         prevlastChildEl11.childElementCount > 1) {
//         totalMoneyNum4 = totalMoneyNum4 - 72
//         console.log(`Thua ${convertNumberToTime(numberTime)} Total ${num}: `, totalMoneyNum4)
//         lastChildEl.lastChild.classList.add('highlight-lose')

//       }
//       else if (lastChildEl.childElementCount == 2 && prevlastChildEl1.childElementCount == 1 &&
//         prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 &&
//         prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount > 1) {
//         console.log('zo danh may ', num);
//         audio.play();

//       }



//     }


//   }


// }

const hanldeWithTX = (listOfTX, num) => {
  if (listOfTX.childElementCount > 12) {
    const lastChildEl = listOfTX.lastChild
    const prevlastChildEl1 = lastChildEl.previousElementSibling
    const prevlastChildEl2 = prevlastChildEl1.previousElementSibling
    const prevlastChildEl3 = prevlastChildEl2.previousElementSibling
    const prevlastChildEl4 = prevlastChildEl3.previousElementSibling
    const prevlastChildEl5 = prevlastChildEl4.previousElementSibling
    const prevlastChildEl6 = prevlastChildEl5.previousElementSibling
    const prevlastChildEl7 = prevlastChildEl6.previousElementSibling
    const prevlastChildEl8 = prevlastChildEl7.previousElementSibling
    const prevlastChildEl9 = prevlastChildEl8.previousElementSibling
    const prevlastChildEl10 = prevlastChildEl9.previousElementSibling
    const prevlastChildEl11 = prevlastChildEl10.previousElementSibling


    {
      if (lastChildEl.childElementCount == 1 && prevlastChildEl1.childElementCount == 1 &&
        prevlastChildEl2.childElementCount == 1 && prevlastChildEl3.childElementCount == 1 &&
        prevlastChildEl4.childElementCount == 1 && prevlastChildEl5.childElementCount == 1 &&
        prevlastChildEl6.childElementCount == 1) {
        console.log('Tai xiu lien tiep danh dc ne', num);
        switch (num) {
          case 'so 1':
            isPlay1 = true
            break;
          case 'so 2':
            isPlay2 = true
            break;
          case 'so 3':
            isPlay3 = true
            break;
          case 'so 4':
            isPlay4 = true
            break;
          case 'so 5':
            isPlay5 = true
            break;
          default:
            break;
        }
        prevlastChildEl1.lastChild.classList.add('highlight-win')
        prevlastChildEl2.lastChild.classList.add('highlight-win')
        prevlastChildEl3.lastChild.classList.add('highlight-win')
        prevlastChildEl4.lastChild.classList.add('highlight-win')
        prevlastChildEl5.lastChild.classList.add('highlight-win')
        prevlastChildEl6.lastChild.classList.add('highlight-win')


      }



    }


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

getDatas500.addEventListener("click", async () => {
  let datas = await handleGetData('http://localhost:3002/api/datas500')
  handleRenderMultiData(datas)
});

getDatas1000.addEventListener("click", async () => {
  let datas = await handleGetData('http://localhost:3002/api/datas1000')
  handleRenderMultiData(datas)
});

getDatas2000.addEventListener("click", async () => {
  let datas = await handleGetData('http://localhost:3002/api/datas2000')
  handleRenderMultiData(datas)
});

deleteData.addEventListener("click", async () => {
  let datas = await handleGetData('http://localhost:3002/keep-last-1000')
  console.log(datas)

  if (confirm("Bạn có chắc chắn muốn xóa không?")) {
    let datas = await handleGetData('http://localhost:3002/keep-last-1000')
    console.log(datas)
  } else {
    console.log("Đã hủy xóa.");
  }
});

startPlay.addEventListener("click", () => {
  startPlaying = !startPlaying
  totalNumberNeedPlay = 0
})


let isGettting = false
let idInterval

const worker = new Worker('worker.js')

const handleCalculatorNumber4 = (num1, num2, num3, num4, num5) => {
  if (tamNum1 == -1) {
    tamNum1 = num1
    tamNum2 = num2
    tamNum3 = num3
    tamNum4 = num4
    tamNum5 = num5
  } else {

    let tempArray = [tamNum1, tamNum2, tamNum3, tamNum4, tamNum5]
    const mangUniq = [...new Set(tempArray)];
    let result;


    // console.log('Mang so truoc do: ', mangUniq)
    // console.log('Mang so hien tai: ', [num1, num2, num3, num4, num5])

    if (mangUniq.length == 4) {
      if (mangUniq.includes(num4)) {
        result = false;
        listOfNumber4.push(0)

      } else {
        result = true;
        listOfNumber4.push(1)

      }

      // console.log('So 4: ', num4);


      if (result) {
        totalOfNumber4 = totalOfNumber4 + mangUniq.length
        // console.log('Thang ${numberTime} total so 4: ', totalOfNumber4);
      } else {
        totalOfNumber4 = totalOfNumber4 - (10 - mangUniq.length)
        // console.log('Thua total so 4: ', totalOfNumber4);
      }
    } else if (mangUniq.length == 5) {
      if (mangUniq.includes(num4)) {
        result = true;
        listOfNumber5.push(1)
      } else {
        result = false;
        listOfNumber5.push(0)
      }

      // console.log('So 4: ', num4);


      if (result) {
        totalOfNumber5 = totalOfNumber5 + mangUniq.length
        // console.log('Thang total so 5: ', totalOfNumber5);
      } else {
        totalOfNumber5 = totalOfNumber5 - (10 - mangUniq.length)
        // console.log('Thua total so 5: ', totalOfNumber5);
      }

      // addNewData(numberTime, totalOfNumber5)

    }


    tamNum1 = num1
    tamNum2 = num2
    tamNum3 = num3
    tamNum4 = num4
    tamNum5 = num5
  }

}

// neu danh sach da trung lon hon 7 thi khi trong vong 1h co 2 so trung thi se danh vao gio sau
const handleCalculatorNumber = (listNumberNeedCal, name) => {
  if (listNumberNeedCal.length > 7) {
    // console.log(name)
    let lent = listNumberNeedCal.length
    if (Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80) == Math.floor(listNumberNeedCal[lent - 3].id % 10000 / 80) &&
      Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80) != Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80)) {
      // console.log('Da zo')
      if (Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80) + 1 == Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) {
        // console.log('Da zo trung');

        totalListSameNumber = totalListSameNumber + (99 - Math.floor((listNumberNeedCal[lent - 1].id % 10000 / 80 - Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) * 80))
        // console.log(`${totalListSameNumber} | ${listNumberNeedCal[lent - 1].id} || ${listNumberNeedCal[lent - 2].id}`)
      } else if (Math.floor(listNumberNeedCal[lent - 2].id % 10000 / 80) + 2 == Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) {
        // console.log('Da zo trung 2');

        totalListSameNumber = totalListSameNumber + (130 - Math.floor((listNumberNeedCal[lent - 1].id % 10000 / 80 - Math.floor(listNumberNeedCal[lent - 1].id % 10000 / 80)) * 80 - 70) * 2)
        // console.log(`${totalListSameNumber} | ${listNumberNeedCal[lent - 1].id} || ${listNumberNeedCal[lent - 2].id}`)
      }

      else {
        // console.log('Da zo xit')
        totalListSameNumber = totalListSameNumber - 210
        // console.log(`${totalListSameNumber} | ${listNumberNeedCal[lent - 1].id}`)

      }
    }

  }
}


// neu trong vong 1h co lon hon 2 so trung thi se danh vao 2h tiep theo
const checkIsPlayThree = (listNumberNeedCal, name) => {
  let lent = listNumberNeedCal.length
  if (lent > 10) {

    //  dieu kien de khi trong 1h co 3 so trung thi 2h tiep theo se bet
    // if (returnTime(listNumberNeedCal[lent - 1].id) == returnTime(listNumberNeedCal[lent - 2].id) &&
    //   returnTime(listNumberNeedCal[lent - 2].id) == returnTime(listNumberNeedCal[lent - 3].id)){

    // // dieu kien khi trong 1h co 2 so trung nhau va danh sach danh phai co it nhat 7 so da trung
    //      if (returnTime(listNumberNeedCal[lent - 1].id) == returnTime(listNumberNeedCal[lent - 2].id) &&
    //       listNumberNeedCal.length > 7){
    // dieu kien khi trong 1h co chi co 1 so da ra va danh sach danh phai co it nhat 7 so da trung
    if (numberTime % 10000 == 960) {




      // console.log(`${name} - so cuoi: ${listNumberNeedCal[lent - 1].id} so gan cuoi: ${listNumberNeedCal[lent - 2].id} so gan cuoi: ${listNumberNeedCal[lent - 3].id}`)
      switch (name) {
        case 'Same number':
          listOfCorrectThree[0].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;
        case 'Less one':
          listOfCorrectThree[1].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;
        case 'Less two':
          listOfCorrectThree[2].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;
        case 'Less ten':
          listOfCorrectThree[3].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;
        case 'Than one':
          listOfCorrectThree[4].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;
        case 'Than two':
          listOfCorrectThree[5].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;
        case 'Than ten':
          listOfCorrectThree[6].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;
        case 'Reverse number':
          listOfCorrectThree[7].isPlay = +returnTime(listNumberNeedCal[lent - 1].id) + 1
          break;

        default:
          break;
      }
    }


  }

}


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

    handleCalculatorNumber4(num1, num2, num3, num4, num5)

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




const handleCheckIsCorrect = () => {
  if (true) {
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
        if (tempTotalNumberRepeat != 0 && numberTime % 1000 > 600) {
          if (totalNumberRepeat - tempTotalNumberRepeat > 150) {
            totalRealNumberReapeat = totalRealNumberReapeat + 150
            // console.log("So tien da thang khi danh so trung nhau cua so 1 va so 10 150: ", totalRealNumberReapeat)
          } else {
            totalRealNumberReapeat = totalRealNumberReapeat - (152 - (totalNumberRepeat - tempTotalNumberRepeat))
            // console.log("So tien da thua khi danh so trung nhau cua so 1 va so 10 150: ", totalRealNumberReapeat)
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
    listNumberPlays.textContent = "";
    let tempNum = +num1;

    if (numberTime % 10000 == 960) {
      startPlaying = true
    }
    if (numberTime % 10000 == 1280) {
      startPlaying = false
      totalNumberNeedPlay = 0
    }

    timeNumber.textContent = convertNumberToTime(numberTime)

    {
      // console.log('so dau index: ', indexNumber);
      let tempLent = numbers[preventNumber].length - 2
      // console.log(numbers[preventNumber][tempLent]);

      if (indexNumber >= 0 && numbers[preventNumber][tempLent] != undefined) {
        if (isSameNumber(numbers[preventNumber][tempLent], num1)) {
          if (indexNumber >= 0 && indexNumber <= 4) {
            if (indexNumber == 0) {
              totalNumerPlayWithTable = totalNumerPlayWithTable + 1
              // console.log(`Thang, tong tien: ${totalNumerPlayWithTable}`);

            } else if (indexNumber == 1) {
              totalNumerPlayWithTable = totalNumerPlayWithTable + 2
              // console.log(`Thang, tong tien: ${totalNumerPlayWithTable}`);
            } else if (indexNumber == 2) {
              totalNumerPlayWithTable = totalNumerPlayWithTable + 4
              // console.log(`Thang, tong tien: ${totalNumerPlayWithTable}`);
            } else if (indexNumber == 3) {
              totalNumerPlayWithTable = totalNumerPlayWithTable + 8
              // console.log(`Thang, tong tien: ${totalNumerPlayWithTable}`);
            } else if (indexNumber == 4) {
              totalNumerPlayWithTable = totalNumerPlayWithTable + 16
              // console.log(`Thang, tong tien: ${totalNumerPlayWithTable}`);
            }
            tongSoThang[indexNumber]++
            checkThangHayThua = 1
            numberCorrects[preventNumber].push({ num: num1, index: numbers[preventNumber].length })

          }

        } else {
          if (indexNumber >= 0 && indexNumber <= 4) {
            if (indexNumber == 0) {
              totalNumerPlayWithTable = totalNumerPlayWithTable - 1
              // console.log(`Thua, tong tien: ${totalNumerPlayWithTable}`);
            } else if (indexNumber == 1) {
              totalNumerPlayWithTable = totalNumerPlayWithTable - 2
              // console.log(`Thua, tong tien: ${totalNumerPlayWithTable}`);
            } else if (indexNumber == 2) {
              totalNumerPlayWithTable = totalNumerPlayWithTable - 4
              // console.log(`Thua, tong tien: ${totalNumerPlayWithTable}`);
            } else if (indexNumber == 3) {
              totalNumerPlayWithTable = totalNumerPlayWithTable - 8
              // console.log(`Thua, tong tien: ${totalNumerPlayWithTable}`);
            } else if (indexNumber == 4) {
              totalNumerPlayWithTable = totalNumerPlayWithTable - 16
              // console.log(`Thua, tong tien: ${totalNumerPlayWithTable}`);
              numberInCorrects[preventNumber].push({ num: num1, index: numbers[preventNumber].length })

              checkThangHayThua = 0
              // handlerSendTele('zo danh thua 16 roi')
              // audio.play();
            }
            tongSoThua[indexNumber]++

          }

        }

        // console.log(isSameNumber(numbers[preventNumber][tempLent], num1), (numbers[preventNumber][tempLent], num1));
        // console.log(
        //   "----------------------------------------------"
        // );
      } else {
        checkThangHayThua = -1
      }

    }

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

    // 
    {
      if (numbersNeedPlay.length > 0) {
        listOfNumberNeedPlayAndNum.push({
          numbersNeedPlay: [...numbersNeedPlay],
          number: num1
        })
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


    // kiem tra khi dau gio neu trong gio truoc dat du dieu kien o ham checkIsPlayThree thi set playing
    {
      if ((numberTime % 10000) % 80 == 0) {
        listOfCorrectThree.forEach((item) => {
          if (item.isPlay == returnTime(numberTime)) {
            item.playing = true
            audio.play();

            console.log(`Bat dau danh so: ${item.name} o gio: ${item.isPlay} ${item.playing}`);
          }
        })
      }
    }


    // kiem tra neu dang playing thi danh trong 2h tiep theo
    {
      listOfCorrectThree.forEach((item) => {
        if (item.playing == true) {
          const isNumberNeedPlay = numbersNeedPlay.find((num) => {
            switch (item.name) {
              case 'Same number':
                return num == tempNum;
              case 'Less one':
                return num == tempNum + 1;
              case 'Less two':
                return num == tempNum + 2;
              case 'Less ten':
                return num == tempNum + 10;
              case 'Than one':
                return num == tempNum - 1;
              case 'Than two':
                return num == tempNum - 2;
              case 'Than ten':
                return num == tempNum - 10;
              case 'Reverse number':
                if (tempNum < 10)
                  return num * 10 == tempNum;
                return num.toString().split("").reverse().join("") == tempNum;
              default:
                return false;
            }
          });
          if (isNumberNeedPlay) {
            item.playing = false
            if (item.totalBet <= 80) {
              item.totalWin = item.totalWin + 99
            } else if (item.totalBet > 80 && item.totalBet <= 170) {
              item.totalWin = item.totalWin + 198
            } else if (item.totalBet > 160 && item.totalBet <= 220) {
              item.totalWin = item.totalWin + 297
            }
            console.info(`Da trung khi dang danh: ${item.name} o gio: ${numberTime} so trung: ${tempNum} tong cuoc: ${item.totalBet} tong thang: ${item.totalWin}`);

            item.totalBet = 0

            let totalWinBet = listOfCorrectThree.reduce((acc, curr) => acc + curr.totalWin, 0)
            console.error(`Tong tien thang hien tai: ${totalWinBet}`);

          } else {
            if (item.totalBet > 220 || parseInt(item.isPlay) + 2 == returnTime(numberTime)) {
              console.warn(`Dung danh nua vi thua qua nhieu: ${item.name} o gio: ${numberTime} tien thua: ${item.totalBet} tong thua : ${item.totalWin}`);
              item.playing = false
              item.totalBet = 0
              let totalWinBet = listOfCorrectThree.reduce((acc, curr) => acc + curr.totalWin, 0)
              console.error(`Tong tien thang hien tai: ${totalWinBet}`);
            }
            else if (item.totalBet <= 80) {
              item.totalBet = item.totalBet + numbersNeedPlay.length
              item.totalWin = item.totalWin - numbersNeedPlay.length
            } else if (item.totalBet > 80 && item.totalBet <= 170) {
              item.totalBet = item.totalBet + numbersNeedPlay.length * 2
              item.totalWin = item.totalWin - numbersNeedPlay.length * 2
            } else if (item.totalBet > 160 && item.totalBet <= 220) {
              item.totalBet = item.totalBet + numbersNeedPlay.length * 3
              item.totalWin = item.totalWin - numbersNeedPlay.length * 3
            }

          }
        }
      })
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

        // tinh toan 3 so dung ket qua tra ve thi gio sau co dung la trung khong

        {


        }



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
      checkIsPlayThree(listOfSameNumber, 'Same number')


      const reverseNumber = numbersNeedPlay.find((num) => {
        if (num < 10)
          return num * 10 == tempNum;
        return num.toString().split("").reverse().join("") == tempNum;
      });
      if (reverseNumber) {


        listOfReverseNumber.push({
          id: numberTime,
          time: convertNumberToTime(numberTime),
          number: num1,
        });

        handleCalculatorNumber(listOfReverseNumber, 'Reverse Number')

      } else {

      }
      checkIsPlayThree(listOfReverseNumber, 'Reverse number')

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
      checkIsPlayThree(listOfLessOneNumber, 'Less one')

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
      checkIsPlayThree(listOfLessTwoNumber, 'Less two')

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
      checkIsPlayThree(listOfLessTenNumber, 'Less ten')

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
      checkIsPlayThree(listOfThanOneNumber, 'Than one')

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
      checkIsPlayThree(listOfThanTwoNumber, 'Than two')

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
      checkIsPlayThree(listOfThanTenNumber, 'Than ten')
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
    numbersNeedPlays = [];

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

      let listNumber = ""

      for (let j = 0; j < numbers[i].length; j++) {
        if (numberCorrects[i].find(data => data.index == j)) {
          listNumber += `<span class="highlight">${numbers[i][j]}</span> `;
        }
        else if (numberInCorrects[i].find(data => data.index == j)) {
          listNumber += `<span class="lowlight">${numbers[i][j]}</span> `;
        } else {
          listNumber += `${numbers[i][j]} `;
        }
      }

      item.innerHTML = `${i < 10 ? "0" : ""}${i}: ${probalityNumber[i]
        }| ${listNumber}`;




      listItem.appendChild(item);
    }


    let lent = numbers[presentNumber].length;
    if (numbers[presentNumber][lent - 1] == numbers[presentNumber][lent - 3]) {
      listOfGap2Number.push({
        id: numberTime,
        time: convertNumberToTime(numberTime),
        number: num1,
      });
    }
    if (listOfNumberNeedPlay[8].isPlay == 1) {
      let numnum = numbers[preventNumber][numbers[preventNumber].length - 2]

      if (numnum < 10) {
        numbersNeedPlays.push(`0${numnum}`)
      }
      else numbersNeedPlays.push(numnum)
    }

    // {
    //   indexNumber = 0
    //   let tempLent = numbers[preventNumber].length - 1
    //   // for (let i = tempLent; i >= 2; i--) {
    //   //   if (isSameNumber(numbers[preventNumber][i], numbers[preventNumber][i - 2])) {
    //   //     if (indexNumber == 0) {
    //   //       console.log('Danh x1', preventNumber)
    //   //     } else if (indexNumber == 1) {
    //   //       console.log('Danh x2', preventNumber)
    //   //     } else if (indexNumber == 2) {
    //   //       console.log('Danh x4', preventNumber)
    //   //     } else if (indexNumber == 3) {
    //   //       console.log('Danh x8', preventNumber)
    //   //     } else if (indexNumber == 4) {
    //   //       console.log('Danh x16', preventNumber)
    //   //     } else if (indexNumber > 4) {
    //   //       console.log(`Thua roi bro oi! ${indexNumber} so hien tai: ${preventNumber}`)
    //   //     }
    //   //     break;
    //   //   } else {
    //   //     indexNumber++
    //   //   }



    //   // }

    // }

    if (numbersNeedPlay.length > 0) {
      listOfNumberNeedPlay.forEach((num) => {
        numbersNeedPlay.forEach((numPlay) => {

          switch (num.name) {
            case 'Same number':
              if (listOfNumberNeedPlay[0].isPlay == 1) {
                if (numPlay < 10) {
                  numbersNeedPlays.push(`0${numPlay}`)
                }
                else numbersNeedPlays.push(numPlay)
              }
              break;
            case 'Than one':
              if (listOfNumberNeedPlay[1].isPlay == 1) {
                if (numPlay >= 99) { }
                else if (numPlay < 9) {
                  numbersNeedPlays.push(`0${numPlay + 1}`)
                }
                else numbersNeedPlays.push(numPlay + 1)
              }
              break;
            case 'Than two':
              if (listOfNumberNeedPlay[2].isPlay == 1) {
                if (numPlay >= 98) { }
                else if (numPlay < 8) {
                  numbersNeedPlays.push(`0${numPlay + 2}`)
                }
                else numbersNeedPlays.push(numPlay + 2)
              }
              break;
            case 'Than ten':
              if (listOfNumberNeedPlay[3].isPlay == 1) {
                if (numPlay >= 90) { }
                else numbersNeedPlays.push(numPlay + 10)
              }
              break;
            case 'Less one':
              if (listOfNumberNeedPlay[4].isPlay == 1) {
                if (numPlay < 1) { }
                else if (numPlay < 11) {
                  numbersNeedPlays.push(`0${numPlay - 1}`)
                }
                else numbersNeedPlays.push(numPlay - 1)
              }
              break;
            case 'Less two':
              if (listOfNumberNeedPlay[5].isPlay == 1) {
                if (numPlay < 2) { }
                else if (numPlay < 12) {
                  numbersNeedPlays.push(`0${numPlay - 2}`)
                }
                else numbersNeedPlays.push(numPlay - 2)
              }
              break;
            case 'Less ten':
              if (listOfNumberNeedPlay[6].isPlay == 1) {
                if (numPlay < 10) {
                }
                else numbersNeedPlays.push(numPlay - 10)
              }
              break;
            case 'Reverse number':
              if (listOfNumberNeedPlay[7].isPlay == 1) {

                if (numPlay < 10) {
                  numbersNeedPlays.push(numPlay * 10)
                } else {
                  numbersNeedPlays.push(numPlay.toString().split("").reverse().join(""))
                }
              }
              break;

            default:
              break;
          }
        })

      });

    }



    listNumberPlays.textContent = numbersNeedPlays.join(" ");

    if (startPlaying) {
      totalNumberNeedPlay = totalNumberNeedPlay + numbersNeedPlay.length;
      // console.log("Tong so tien da danh: ", totalNumberNeedPlay);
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
  //  && listSameNumber.lastChild.previousElementSibling.classList.contains('green')
  // listSameNumber.lastChild.classList.contains('green') && 
  {
    if (listSameNumber.childElementCount > 2) {
      if (listSameNumber.lastChild.classList.contains('green') && listSameNumber.lastChild.previousElementSibling.classList.contains('red')) {
        // console.log('chuan bi tinh than danh 11 22 33')
        // handlerSendTele(`Chuan bi danh 11 22 33 ${numberTime} ${convertNumberToTime(numberTime)}}`)


        numbersNeedPlay.forEach((num) => {
          const sameTwoNumber1 = num.toString().split("");
          if (
            (sameTwoNumber1.length == 2 &&
              sameTwoNumber1[0] == sameTwoNumber1[1]) ||
            num == 0
          ) {
            // audio.play();
            // console.log('zo danh so trung 11 22 33')
            // handlerSendTele(`Zo danh 11 22 33 ${numberTime} ${convertNumberToTime(numberTime)}}`)
          }
        });

      }

    }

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

  gap2NumberEl.innerHTML = listOfGap2Number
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
        listOfTX1.scrollLeft = listOfTX1.scrollWidth;

      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX1.appendChild(itemTX);
        listOfTX1.scrollLeft = listOfTX1.scrollWidth;

        tempTX1 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX1 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX1.lastChild.appendChild(spanItem)
        listOfTX1.scrollLeft = listOfTX1.scrollWidth;

      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX1.appendChild(itemTX);
        listOfTX1.scrollLeft = listOfTX1.scrollWidth;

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
    listOfTX1.scrollLeft = listOfTX1.scrollWidth;

  }

  if (listOfTX1.lastChild) {
    handleTxThan8(listOfTX1, 'Số đầu', num)
    hanldeWithTX(listOfTX1, 'Số đầu')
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
        listOfTX2.scrollLeft = listOfTX2.scrollWidth;

      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX2.appendChild(itemTX);
        listOfTX2.scrollLeft = listOfTX2.scrollWidth;

        tempTX2 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX2 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX2.lastChild.appendChild(spanItem)
        listOfTX2.scrollLeft = listOfTX2.scrollWidth;

      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX2.appendChild(itemTX);
        listOfTX2.scrollLeft = listOfTX2.scrollWidth;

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
    listOfTX2.scrollLeft = listOfTX2.scrollWidth;

  }

  if (listOfTX2.lastChild) {
    handleTxThan8(listOfTX2, 'Số hai', num)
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
        listOfTX3.scrollLeft = listOfTX3.scrollWidth;

      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX3.appendChild(itemTX);
        listOfTX3.scrollLeft = listOfTX3.scrollWidth;

        tempTX3 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX3 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX3.lastChild.appendChild(spanItem)
        listOfTX3.scrollLeft = listOfTX3.scrollWidth;

      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX3.appendChild(itemTX);
        listOfTX3.scrollLeft = listOfTX3.scrollWidth;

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
    listOfTX3.scrollLeft = listOfTX3.scrollWidth;

  }

  if (listOfTX3.lastChild) {
    handleTxThan8(listOfTX3, "Số ba", num);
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
        listOfTX4.scrollLeft = listOfTX4.scrollWidth;


      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX4.appendChild(itemTX);
        tempTX4 = 0 // gan tri la xiu
        listOfTX4.scrollLeft = listOfTX4.scrollWidth;


      }
    } else {
      if (tempTX4 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX4.lastChild.appendChild(spanItem)
        listOfTX4.scrollLeft = listOfTX4.scrollWidth;


      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX4.appendChild(itemTX);
        tempTX4 = 1
        listOfTX4.scrollLeft = listOfTX4.scrollWidth;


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
    listOfTX4.scrollLeft = listOfTX4.scrollWidth;


  }
  //xu ly o day cung dc
  if (listOfTX4.lastChild) {
    handleTxThan8(listOfTX4, 'Số bốn', num)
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
        listOfTX5.scrollLeft = listOfTX5.scrollWidth;


      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'X'
        itemTX.classList.add('blue')
        itemTX.appendChild(spanItem);
        listOfTX5.appendChild(itemTX);
        listOfTX5.scrollLeft = listOfTX5.scrollWidth;

        tempTX5 = 0 // gan tri la xiu
      }
    } else {
      if (tempTX5 == 1) { // gia tri truoc la tai
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        listOfTX5.lastChild.appendChild(spanItem)
        listOfTX5.scrollLeft = listOfTX5.scrollWidth;

      }
      else {
        var itemTX = document.createElement("li");
        var spanItem = document.createElement('span')
        spanItem.textContent = 'T'
        itemTX.appendChild(spanItem);
        itemTX.classList.add('red')
        listOfTX5.appendChild(itemTX);
        listOfTX5.scrollLeft = listOfTX5.scrollWidth;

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
    listOfTX5.scrollLeft = listOfTX5.scrollWidth;

  }

  if (listOfTX5.lastChild) {
    handleTxThan8(listOfTX5, "Số năm", num);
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

