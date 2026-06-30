
let key='7b77e398d00009fd43263ad60adcb9d0'
let input=document.querySelector('input')
let button=document.querySelector('button')

let GeoUrl=(city)=>{
    return `http://api.openweathermap.org/geo/1.0/direct?q=${city}&limit=5&appid=${key}`
}
let WeatherUrl=(lat,lon)=>{
    return `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}`
}
button.addEventListener('click',()=>{
    let url=GeoUrl(input.value)
    axios.get(url).then(res=>{
        // let data=res.data
        let data=res.data[0] //for india wala not other country delhi
        // console.log(data)
        let lat=data.lat;
        let lon=data.lon
        return {lat,lon}
    }).then(data=>{
        let lat=data.lat
        let lon=data.lon
        // console.log(lat,lon)
        let url1=WeatherUrl(lat,lon)
        axios.get(url1).then(res=>{
            let data=res.data
            console.log(data)
        })
    }).catch(err=>{
        console.log(err)
    })
})