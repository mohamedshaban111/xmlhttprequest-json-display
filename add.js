// // Needed Output

// let myRequest = new XMLHttpRequest();
// myRequest.open("GET","./test.json");
// myRequest.send();
// console.log(myRequest)

// myRequest.onreadystatechange = function(){
//     let length;
//     if(this.status === 200 && this.readyState === 4){
//         // console.log(this.responseText);
//         // console.log(this.responseURL);
//         let res = this.responseText;
//         let mainData = JSON.parse(res);
//         length = mainData.length;
//         for(let i=0;i<mainData.length;++i){
//             mainData[i].Ariticle_Section = "ALL";
//             console.log("=================");
//         }
//         console.log(mainData);
//         const UpdateData = JSON.stringify(mainData);
//         console.log(UpdateData);
//     }
//     let data = JSON.parse(myRequest.responseText);
//     let gParent = document.createElement("span");
//     gParent.classList.add("data")
//     for(let i=0;i<length;++i){
//         console.log("=====");
//         let parent = document.createElement("div");
//                 let id = document.createTextNode(data[i].id);
//             let h2 = document.createElement("h2");
//                     let tit = document.createTextNode(data[i].Article_Tittle);
//                 h2.append(tit);
//                 parent.append(h2);
//             for(let j=0;j<3;++j){
//                 let p = document.createElement("p");
//                     let name = document.createTextNode(data[i].Name_Author);
//                     let sec = document.createTextNode(data[i].Ariticle_Section);
//                     let con = document.createTextNode(data[i].Article_Content);
//                 (j==0)? p.appendChild(name): (j==1)? p.appendChild(sec) : p.appendChild(con);
//                 parent.append(p);
//             }

//             parent.classList.add(id.textContent);
//             gParent.appendChild(parent);

//         document.body.appendChild(gParent);
//     }
//     }

// myRequest.onload = console.log("Loaded From Method");

let myRequest = new XMLHttpRequest();

myRequest.open("GET", "./test.json");
myRequest.send();

myRequest.onreadystatechange = function () {
  if (this.readyState === 4 && this.status === 200) {
    let mainData = JSON.parse(this.responseText);

    // modify data
    mainData.forEach((item) => {
      item.Ariticle_Section = "ALL";
    });

    let gParent = document.createElement("div");
    gParent.classList.add("data");

    mainData.forEach((item) => {
      let parent = document.createElement("div");

      let h2 = document.createElement("h2");
      h2.textContent = item.Article_Tittle;
      parent.appendChild(h2);

      let p1 = document.createElement("p");
      p1.textContent = item.Name_Author;

      let p2 = document.createElement("p");
      p2.textContent = item.Ariticle_Section;

      let p3 = document.createElement("p");
      p3.textContent = item.Article_Content;

      parent.append(p1, p2, p3);

      gParent.appendChild(parent);
    });

    document.body.appendChild(gParent);
  }
};

// correct onload
myRequest.onload = function () {
  console.log("Loaded From Method");
};
