function download(url){
    return new Promise((res,rej)=>{
        if(!url) rej("Url not Provided");
        else{
            console.log("Download Start")
            setTimeout(()=>{
                let movie=url.split('/').pop();
                res(movie)
            },2000)
        }
    })
}
let p=download('http://fakeurl.com/movie/jaanidushman.mp4')
// let p = downloadMovie(); // catch call kr dega
p.then(function(movieName){
    console.log("Download Completed",movieName)
}).catch((msg)=>{
    console.log(msg)
})