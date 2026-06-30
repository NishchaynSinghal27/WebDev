

let input=document.querySelector('input')
let button=document.querySelector('button')
let key='7b77e398d00009fd43263ad60adcb9d0'
let GeoUrl=(city)=>{
    return `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${key}`
}
button.addEventListener('click',()=>{
     let city = input.value;
    let url=GeoUrl(city)
    axios.get(url).then(data=>{
        data=data.data[0]
        console.log(data)
    })
    .catch(err=>{
        console.log(err)
    })
})