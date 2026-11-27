async function getFact(){
    let response= await fetch('https://meowfacts.herokuapp.com/');
    let final=await response.json();
    document.getElementById('box').innerText=final.data[0];


    console.log(final.data[0]);
}