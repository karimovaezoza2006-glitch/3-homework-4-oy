// 1-masala: 
// Ikki massiv berilgan. Ulardagi takrorlangan elementlarni toping.
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]
function birxil(a, b) {
    let res = [];
    for (let i = 0; i < a.length; i++) {
        if (b.includes(a[i]) && !res.includes(a[i])) {
            res.push(a[i]);
        }
    }
    return res;
}
console.log( birxil([1, 2, 3, 4], [3, 4, 5, 6]));

// 2-masala:
// Massiv ichida eng ko‘p uchragan elementni va uning sonini toping.
// Input: [1, 2, 2, 3, 3, 3, 4]
// Output: { element: 3, count: 3 }

function engkop(a) {
    let soni = {};
    for (let i = 0; i < a.length; i++) {
        if (soni[a[i]]) soni[a[i]]++;
        else soni[a[i]] = 1;
    }
    let max = 0;
    let el = null;
    for (let k in soni) {
        if (soni[k] > max) {
            max = soni[k];
            el = k;
        }
    }
    return { element: Number(el), count: max };
}
console.log(engkop([1, 2, 2, 3, 3, 3, 4]));

// 3-masala:
// Massiv va target berilgan. Ikkita element yig‘indisi targetga teng bo‘lsa, ularning indeksini qaytaring.
// Input: [2, 7, 11, 15], target = 9
// Output: [0, 1]
function indeks(a, t) {
    for (let i = 0; i < a.length; i++) {
        for (let j = i + 1; j < a.length; j++) {
            if (a[i] + a[j] === t) {
                return [i, j];
            }
        }
    }
    return [];
}
console.log("3-masala natija:", indeks([2, 7, 11, 15], 9));


// 4-masala:
// Massivni k marta o‘ng tomonga siljiting.
// Input: [1, 2, 3, 4, 5], k = 2
// Output: [4, 5, 1, 2, 3]

function siljit(a, k) {
    let n = a.length;
    k = k % n;
    for (let i = 0; i < k; i++) {
        let oxirgi = a.pop();
        a.unshift(oxirgi);
    }
    return a;
}
console.log(siljit([1, 2, 3, 4, 5], 2));

// 5-masala:
// NxM matritsani transpozitsiya qiling (qator ↔ ustun).
// Input: [[1,2,3],[4,5,6]]
// Output: [[1,4],[2,5],[3,6]]

function teskari(m) {
    let res = [];
    for (let i = 0; i < m[0].length; i++) {
        let qator = [];
        for (let j = 0; j < m.length; j++) {
            qator.push(m[j][i]);
        }
        res.push(qator);
    }
    return res;
}
console.log( teskari([[1, 2, 3], [4, 5, 6]]));

// 6-masala:
// Massivdagi sonlardan eng uzun ketma-ket sonlar ketma-ketligini toping.
// Input: [100, 4, 200, 1, 3, 2]
// Output: 4  (ya'ni 1,2,3,4)

function ketmaket(a) {
    let set = new Set(a);
    let eng = 0;

    for (let x of set) {
        if (!set.has(x - 1)) {
            let y = x;
            let san = 1;
            while (set.has(y + 1)) {
                y++;
                san++;
            }
            if (san > eng) eng = san;
        }
    }
    return eng;
}
console.log( ketmaket([100, 4, 200, 1, 3, 2]));

// 6-masala:
// Massivdagi sonlardan eng uzun ketma-ket sonlar ketma-ketligini toping.
// Input: [100, 4, 200, 1, 3, 2]
// Output: 4  (ya'ni 1,2,3,4)

function ketmaket(a) {
    let set = new Set(a);
    let eng = 0;

    for (let x of set) {
        if (!set.has(x - 1)) {
            let y = x;
            let san = 1;
            while (set.has(y + 1)) {
                y++;
                san++;
            }
            if (san > eng) eng = san;
        }
    }
    return eng;
}
console.log("6-masala natija:", ketmaket([100, 4, 200, 1, 3, 2]));


// 7-masala:
// Stringdagi faqat bir marta uchragan birinchi belgini toping. Agar yo‘q bo‘lsa -1 chiqsin.
// Input: "leetcode"
// Output: "l"

function birinchi(s) {
    for (let i = 0; i < s.length; i++) {
        if (s.indexOf(s[i]) === s.lastIndexOf(s[i])) {
            return s[i];
        }
    }
    return -1;
}
console.log("7-masala natija:", birinchi("leetcode"));

// 8-masala:
// Massivdagi elementlarni juft va toq bo‘lishiga qarab guruhlang.
// Input: [1,2,3,4,5,6]
// Output: { even: [2,4,6], odd: [1,3,5] }

function ajrat(a) {
    let juft = [];
    let toq = [];
    for (let i = 0; i < a.length; i++) {
        if (a[i] % 2 === 0) juft.push(a[i]);
        else toq.push(a[i]);
    }
    return { even: juft, odd: toq };
}
console.log("8-masala natija:", ajrat([1, 2, 3, 4, 5, 6]));

