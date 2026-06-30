let download=function(url){
    return new Promise((res,rej)=>{
        if(!url) rej("movie nhi laye")
        else{
            console.log(url," Le aaye")
            setTimeout(()=>{
                let movieName = url.split('/').pop();
                res(movieName)
            },2000)
    }

    })
}
let compress=function(movieName){
    return new Promise((res,rej)=>{
        if(!movieName) rej("Movie is not provided, cannot compress");
    else{
        console.log("Compression Start")
        setTimeout(()=>{
            let compressedMovie = movieName.split('.')[0] + '.zip';
            res(compressedMovie)
        },2000)
    }
    })
}

let p = download('http://fakeurl.com/movie/jaanidushman.mp4');
p.then((movieName)=>{
    console.log("Download completed", movieName)
    compress(movieName)
    .then((compressedMovie) => {
            console.log("Compression completed", compressedMovie)
        })
        .catch(msg => {
            console.log(msg);
        })
}).catch(msg => {
    console.log(msg);
})