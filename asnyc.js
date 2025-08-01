let url = "https://catfact.ninja/fact";

fetch(url).then((res) => {
    return res.json();
})
    .then((data) => {
        console.log("data1 fact", data.fact)
        return fetch(url)
    })
    .then((res) => {
        return res.json();
    })
    .then((data2) => {
        console.log("data2 fact ", data2.fact)
    })
    .catch((err) => {
        console.log(err)
    })

    // ---------------------async and await---------------

async function getfacts() {
    try {

        let res = await fetch(url)
        let data = await res.json();

        console.log(data.fact)

        let res2 = await fetch(url)
        let data2 = await res2.json();

        console.log(data2.fact)
    }


    catch (e) {
        console.log("error ", e)
    }

}


async function getfacts() {
    try {
        let res = await axios.get(url)
        console.log(res.data.fact);
    }
    catch (e) {
        console.log(e)
    }



}