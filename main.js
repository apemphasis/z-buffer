class Point {
    x = 0
    y = 0
    z = 0

    constructor(X=0, Y=0, Z=0) {
        this.x = X * 1;
        this.y = Y * 1;
        this.z = Z * 1;
    }
}

function randomColor(){
    const r = Math.floor(Math.random() * 156);
    const g = Math.floor(Math.random() * 156);
    const b = Math.floor(Math.random() * 156);
    const toHex = (c) => c.toString(16).padStart(2, '0');
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

class Figure {
    name
    points
    color

    constructor(name = 'Полигон', points = [new Point()], color = randomColor()){
        
        this.name = name
        this.points = points
        this.color = color

        
    }

    addPoint( p = new Point() ){
        this.points.push(p);
    }

    setColor(c){
        this.color = c;
    }

    deletePoint(i){
        this.points.splice(i, 1);
    }

    findMinX(){
        let res = this.points[0].x
        for (let i = 1; i < this.points.length; i++) {
            const el = this.points[i];
            if(el.x < res) {res = el.x}
        }
        return res
    }
    findMaxX(){
        let res = this.points[0].x
        for (let i = 1; i < this.points.length; i++) {
            const el = this.points[i];
            if(el.x > res) {res = el.x}
        }
        return res
    }
    findMinY(){
        let res = this.points[0].y
        for (let i = 1; i < this.points.length; i++) {
            const el = this.points[i];
            if(el.y < res) {res = el.y}
        }
        return res
    }
    findMaxY(){
        let res = this.points[0].y
        for (let i = 1; i < this.points.length; i++) {
            const el = this.points[i];
            if(el.y > res) {res = el.y}
        }
        return res
    }

    getZ(X, Y){
        if(this.points.length == 1) {return this.points[0].z}

        if(this.points.length == 2) {
            let p1 = this.points[0]
            let p2 = this.points[1] // точка М
            let a = {
                "x":  p1.x-p2.x,
                "y":  p1.y-p2.y,
                "z":  p1.z-p2.z,
            } 
            return p2.z + (X-p2.x)*a.z/a.x
        }

        let p1 = this.points[0]
        let p2 = this.points[1] // точка М
        let p3 = this.points[2]
        // направляющие векторы
        
        let a = {
            "x":  p1.x-p2.x,
            "y":  p1.y-p2.y,
            "z":  p1.z-p2.z,
        }
        let b = {
            "x":  p3.x-p2.x,
            "y":  p3.y-p2.y,
            "z":  p3.z-p2.z,
        }
        let t = (X - p2.x - (b.x / b.y)*(Y - p2.y))/(a.x - b.x*a.y/b.y)
        let s = (Y - p2.y - a.y * t)/b.y
        return p2.z + a.z*t + b.z*s //z
    }
}

//let f1 = [new Figure("Test", [new Point(12, 35, 0), new Point(125, 15, 0),new Point(162, 135, 0)]), new Figure()];
let f1 = [new Figure("Test", [new Point(50, 5, 5), new Point(170, 5, 5),new Point(100, 155, 0)]), new Figure("Test", [new Point(30, 195, 15), new Point(190, 185, 15),new Point(100, 65, 0)], "#00ff00")];
//let f1 = [new Figure("Test", [new Point(0, 0, 5), new Point(100, 20, 5)])];
//let f1 = []



//-------------Figure Start

function renderFigure(arr) {
    let wrap = document.querySelector('.figure-list-wrapper')
    let insert = "";
    if(arr.length == 0){
        document.querySelector(".no-figures").classList.remove("ds-none");
        wrap.classList.add('ds-none')
    }
    else{
        document.querySelector(".no-figures").classList.add("ds-none");
        wrap.classList.remove('ds-none')
    }
    for (let j = 0; j < arr.length; j++) {

        const fig = arr[j];
        
        let temp = `<div class="figure"><div class="fig-header"><label>${fig.name}</label><input type="color" name="" id="" value="${fig.color}" findex="${j}" class="color-picker"></div><div class="point-list-wrapper">`
        
        for (let i = 0; i < fig.points.length; i++) {
            temp += `<div class="point"><div class="coord-wrap"><label>x:&nbsp</label><input type="number" name="pointX" id="" value="${fig.points[i].x}" findex="${j}" pindex="${i}"></div><div class="coord-wrap"><label>y:&nbsp</label><input type="number" name="pointY" id=""  value="${fig.points[i].y}"  findex="${j}" pindex="${i}"></div><div class="coord-wrap"><label>z:&nbsp</label><input type="number" name="pointZ" id="" value="${fig.points[i].z}"  findex="${j}" pindex="${i}"></div><div class="remove-point"   findex="${j}" pindex="${i}"><img src="./assets/trash.svg" alt=""></div></div>`
        }

        temp += `</div><div class="fig-controls-wrapper"><div class="fig-btn add-point-btn" findex="${j}"><label>Добавить точку</label></div><div class="fig-btn delete-fig-btn" findex="${j}"><label>Удалить полигон</label></div></div></div>`
        insert += temp
    }
    wrap.innerHTML = insert

    let addPointBtn = document.getElementsByClassName("add-point-btn");

    for (let i = 0; i < addPointBtn.length; i++) {
        const btn = addPointBtn[i];
        btn.addEventListener("click", ()=>{
            let index = btn.getAttribute("findex")
            arr[index].addPoint();
            renderFigure(arr);
        })
    }

    let deletePointBtn = document.getElementsByClassName("remove-point");

    for (let i = 0; i < deletePointBtn.length; i++) {
        const btn = deletePointBtn[i];
        btn.addEventListener("click", ()=>{
            let findex = btn.getAttribute("findex")
            let pindex = btn.getAttribute("pindex")
            arr[findex].points.splice(pindex, 1);
            if(arr[findex].points.length == 0){
                arr.splice(findex, 1);
            }
            renderFigure(arr);
        })
    }

    let deleteFigBtn = document.getElementsByClassName("delete-fig-btn");

    for (let i = 0; i < deleteFigBtn.length; i++) {
        const btn = deleteFigBtn[i];
        btn.addEventListener("click", ()=>{
            let index = btn.getAttribute("findex")
            arr.splice(index, 1);
            renderFigure(arr);
        })
    }

    let colorPicker = document.getElementsByClassName("color-picker");

    for (let i = 0; i < colorPicker.length; i++) {
        const btn = colorPicker[i];
        btn.addEventListener("change", ()=>{
            let index = btn.getAttribute("findex")
            arr[index].color = btn.value;
            renderFigure(arr);
        })
    }

    let pointXPicker = document.getElementsByName("pointX");

    for (let i = 0; i < pointXPicker.length; i++) {
        const btn = pointXPicker[i];
        btn.addEventListener("change", ()=>{
            let findex = btn.getAttribute("findex")
            let pindex = btn.getAttribute("pindex")
            arr[findex].points[pindex].x = btn.value*1;
            renderFigure(arr);
        })
    }

    let pointYPicker = document.getElementsByName("pointY");

    for (let i = 0; i < pointYPicker.length; i++) {
        const btn = pointYPicker[i];
        btn.addEventListener("change", ()=>{
            let findex = btn.getAttribute("findex")
            let pindex = btn.getAttribute("pindex")
            arr[findex].points[pindex].y = btn.value*1;
            renderFigure(arr);
        })
    }

    let pointZPicker = document.getElementsByName("pointZ");

    for (let i = 0; i < pointZPicker.length; i++) {
        const btn = pointZPicker[i];
        btn.addEventListener("change", ()=>{
            let findex = btn.getAttribute("findex")
            let pindex = btn.getAttribute("pindex")
            arr[findex].points[pindex].z = btn.value*1;
            renderFigure(arr);
        })
    }
}

renderFigure(f1);

let addFigBtn = document.querySelector('.add-fig-btn')
   
addFigBtn.addEventListener("click", ()=>{
    f1.push(new Figure());
    
    renderFigure(f1);
})


//-------------Figure End


//-------------Message Box

function callMessageBox(m){
    let messageBox = document.querySelector('.message-box')
    messageBox.innerHTML = `<label>Ошибка: неверный ввод</label><p>Все полигоны должны быть плоскими, но полигон <underline>${m.name}</underline> не плоский</p>`
    messageBox.classList.add('active-box')

    setTimeout(()=>{
        messageBox.classList.remove('active-box')
    }, 3000)
}


//-------------Field Start


let field = document.querySelector('.field-wrapper')

function generateField(){
    let fieldX = document.getElementById("fieldX").value*1
    let fieldY = document.getElementById("fieldY").value*1
    
    field.setAttribute('style', `grid-template-columns: repeat(${fieldX}, 1fr);grid-template-rows: repeat(${fieldY}, 1fr);`)
    let temp="";
    for (let i = fieldY-1; i >= 0 ; i--) {
        for (let j = 0; j <= fieldX-1 ; j++) {
            temp += `<div class="pixel" x="${j}" y="${i}"></div>`
        }
    }
    field.innerHTML = temp;
}

generateField()

let perform = document.querySelector(".perform-btn")
let pixels = document.getElementsByClassName('pixel');
perform.addEventListener("click", ()=>{
    
    
    
    for (let i = 0; i < f1.length; i++) {
        if(f1[i].points.length > 3){
            if(!isPlane(f1[i])){
                callMessageBox(f1[i]);
                return
            }
        }
        
    }

    generateField()

    let fieldY = document.getElementById("fieldY").value*1
    let zMatrix = []
    for (let i = 0; i < fieldY; i++) {
        zMatrix[i] = []
    }
    for (let i = 0; i < f1.length; i++) {
    
        const f = f1[i];
        for (let j = 0; j < pixels.length; j++) {
            const pixel = pixels[j];
            let x = pixel.getAttribute('x')*1;
            let y = pixel.getAttribute('y')*1;
            
            let flag = isPointInPolygon(new Point(x, y, 0), f)
            if(flag) {
                let z = f.getZ(x, y);
                if(zMatrix[x][y] == undefined || zMatrix[x][y] <= z){
                    pixel.setAttribute('style', `background:${f.color};`)
                    zMatrix[x][y] = z; 
                }
            }

        }
    }
})

function isPlane(f){
    let p1 = f.points[0]
    let p2 = f.points[1] // точка М
    let p3 = f.points[2]
    // направляющие векторы
    let a = {
        "x":  p1.x-p2.x,
        "y":  p1.y-p2.y,
        "z":  p1.z-p2.z,
    }
    let b = {
        "x":  p3.x-p2.x,
        "y":  p3.y-p2.y,
        "z":  p3.z-p2.z,
    }
    //нормальный вектор
    let n ={
        "x":  a.y*b.z - b.y*a.z,
        "y":  -(a.x*b.z - b.x*a.z),
        "z":  a.x*b.y - b.x*a.y,
    }
    // общее ур-ние плоскости Ах+By+Cz+D=0, D=-x0-y0-z0
    for (let i = 3; i < f.points.length; i++) {
        const p = f.points[i];
        if(n.x*p.x + n.y*p.y + n.z*p.z - p2.x - p2.y - p2.z != 0){
            return false
        }
    }
    return true
}

function isPointInPolygon(point, fig) {
    let Xmax = fig.findMaxX()
    let Xmin = fig.findMinX()
    let Ymax = fig.findMaxY()
    let Ymin = fig.findMinY()
    polygon = fig.points


    if (polygon.length == 1 && point.x == polygon[0].x && point.y == polygon[0].y) {
        return true
    }


    if(polygon.length == 2){
        let n = {
            "x": -(polygon[1].y - polygon[0].y),
            "y": polygon[1].x - polygon[0].x,
            //"z": polygon[1].z - polygon[0].z,
        }
        let fieldX = document.getElementById("fieldX").value*1
        let fieldY = document.getElementById("fieldY").value*1
        if(0 == Math.round((n.x*point.x + n.y*point.y - polygon[0].x - polygon[0].y)/ ((fieldX+fieldY)/2)) && Xmin <= point.x && point.x <= Xmax && Ymin <= point.y && point.y <= Ymax ) {
            
            return true
        }
    }


    if (polygon.length < 3) return false; // Не полигон
    
    let inside = false;
    const x = point.x;
    const y = point.y;
    
    // Проходим по всем ребрам полигона
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const xi = polygon[i].x;
        const yi = polygon[i].y;
        const xj = polygon[j].x;
        const yj = polygon[j].y;
        
        // Проверяем пересечение луча с ребром
        const intersect = ((yi > y) !== (yj > y)) &&
            (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        
        if (intersect) {
            inside = !inside;
        }
    }
    
    return inside;
}

let clearBtn = document.querySelector(".clear-btn")
clearBtn.addEventListener('click', ()=>{
    generateField()
})

let fieldInput = document.getElementsByClassName('field-input')

for (let i = 0; i < fieldInput.length; i++) {
    const input = fieldInput[i];
    input.addEventListener("change", ()=>{
        generateField()
    })
}


//-------------Field end

document.querySelector('.loader').classList.add('ds-none')