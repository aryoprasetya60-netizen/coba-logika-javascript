//soal 1
function findMax(arr){
    let max = 0;
    for(let i = 0; i < arr.length-1; i++){
        if(arr[i] > max){
            max = arr[i];
        }
    }
    return max;
}
console.log("Jawaban Soal 1 : "+findMax([7, 10, 3, 9]));

//soal 2
function sumEven(arr){
    let jumlah = 0;
    for(let i = 0; i < arr.length;i+=2){
        jumlah += arr[i];
    }
    return jumlah;
}
console.log("Jawaban Soal 2 : "+sumEven([2, 5, 8, 7, 4]));

//soal 3
function revArray(arr){
    let tmp = [];
    for(let i=0;i<arr.length;i++){
        for(let j=arr.length-1-i;j>=arr.length-1-i;j--){
            tmp[j] = arr[i];
        }
    }
    return tmp;
}
console.log("Jawaban Soal 3 : "+revArray([1, 2, 3, 4, 5]));

//soal 4
function checkMissing(arr){
    arr.sort(function(a,b){return a - b});
    const hilang = [];
    for (let i = 0; i < arr.length - 1; i++) {

        for (let j = arr[i] + 1; j < arr[i + 1]; j++) {
            hilang.push(j);
        }

    }


    return hilang;
}
console.log("Jawaban Soal 4 : "+checkMissing([3, 7, 4, 8, 10]));

//soal 5
function delDuplikat(arr){
    let hasil = [];

        for (let i = 0; i < arr.length; i++) {

            let ditemukan = false;

            for (let j = 0; j < hasil.length; j++) {

                if (arr[i] === hasil[j]) {
                    ditemukan = true;
                    break;
                }

            }

            if (!ditemukan) {
                hasil.push(arr[i]);
            }
        }

    return hasil;
}
console.log("Jawaban Soal 5 : "+delDuplikat([1, 2, 2, 3, 4, 4, 5, 4, 7]));

//soal 6
function gabungArray(arr1, arr2){
    let hasil = arr1.concat(arr2);
    arr1.push(...arr2);
    return arr1;
}
console.log("Jawaban Soal 6 : "+gabungArray([1, 2, 3], [4, 5, 6]));

console.log("=====================================================");
// soal 1
function TwoSum(arr, target){
    for(let i=0;i<arr.length-1;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i]+arr[j]===target){
                return (i, j);
            }
        }
    }
    return "Hasil Tidak Ditemukan";
}
console.log("Jawaban Soal 1 : "+TwoSum([2, 7, 11, 15], 13));

// soal 2
function FizzBuzz(n){
    const arr = [];
    for(let i=1;i<=n;i++){
        if(i%3===0 && i%5===0){
            arr.push("FizzBuzz");
        }
        else if(i%3===0){
            arr.push("Fizz");
        } else if(i%5===0){
            arr.push("Buzz");
        } else {
            arr.push(i);
        }
    }
    return arr.join(", ");
}
console.log("Jawaban Soal 2 : "+FizzBuzz(15));

//Soal 3
function ReverseString(n){
    let teksbaru = "";
    for(let i=n.length-1;i>=0;i--){
        teksbaru += n[i];
    }
    return teksbaru;
}
console.log("Jawaban Soal 3 : "+ReverseString("javascript"));

//Soal 4
function FrekuensiKarakter(n){
    const hasil = {};
    for(let i=0;i<n.length;i++){
        let huruf = n[i];
        if(hasil.hasOwnProperty(huruf)){
            hasil[huruf]+=1;
        } else {
            hasil[huruf]=1;
        }
    }
    return hasil;

}
console.log("Jawaban Soal 4 : ")
console.log(FrekuensiKarakter("programming"));

//Soal 5
function Palindrome(n){
    for(let i=0;i<n.length/2;i++){
        if(n[i]!==n[n.length-1-i]){
            return false;
        }
    }
    return true;
}
console.log("Jawaban Soal 5 : "+Palindrome("kasur rusak"));

//tes soal nomor 5 dengan cara mengabaikan spasi
function PalindromeCoba(str){
    let i = 0;
    let j = str.length - 1;

    while (i < j) {

        while (str[i] === " ") {
            i++;
        }

        while (str[j] === " ") {
            j--;
        }

        if (str[i] !== str[j]) {
            return false;
        }

        i++;
        j--;
    }

    return true;
}
console.log("Jawaban Soal 5 mengabaikan spasi : "+PalindromeCoba("kasur rusak"));

//tes soal nomor 6
function secondLargest(arr){
    let max = arr[0];
    let secMax = arr[0];
    for(let i=0;i<arr.length;i++){
        if(arr[i]>max){
            secMax = max;
            max = arr[i];
        } else if(arr[i]<max && arr[i]>secMax){
            secMax = arr[i];
        }
    }
    if(arr.length<2){
        return "tidak ada angka terbesar kedua";
    } else {
    return secMax;
    }
}
console.log("Jawaban Soal 6 : "+secondLargest([12,5,9,20,20,17]));

//tes soal nomor 7
function rotateArray(arr, k){
    if(arr.length===0){
        return "array kosong";
    }
    else if(k > arr.length){
        k %= arr.length;
    }
        while(k>0){
            let pop = arr.pop();
            arr.unshift(pop);
            k--;
        }
        return arr;
}
console.log("Jawaban Soal 7 : "+rotateArray([12,5,9,20,17], 3));

//tes soal nomor 8
function intersection(arr1, arr2){
    if(arr1.length===0 || arr2.length===0){
        return [];
    }
    const interSec = new Array;
    for(let i=0;i<arr1.length;i++){
        let ditemukan = false;
        for(let a=0;a<interSec.length;a++){
            if(arr1[i] === interSec[a]){
                ditemukan = true;
                break;
            }
        }
        if(!ditemukan){
            for(let j=0;j<arr2.length;j++){
                if(arr1[i]===arr2[j]){
                    interSec.push(arr1[i]);
                    break;
                }
            }
        }
    }
    return interSec;
}
console.log("Jawaban Soal 8 : "+ intersection([1, 2, 2, 3], [2, 2, 3]));