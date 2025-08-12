const main = document.querySelector('.main');
const grid = document.querySelector('#grid');
const reset = document.querySelector('#reset');
const gridSizeValue = document.querySelector('.gridSizeValue');
const selectColor = document.querySelector('#selectColor')

const GRID_SIZE_DEFAULT = 256;

gridSizeValue.textContent = grid.value;

grid.addEventListener('input', ()=>{
    main.innerHTML = "";
    const gridSize = grid.value * grid.value;
    gridSizeValue.textContent = grid.value;
    renderEtchASketch(gridSize);
})

reset.addEventListener('click', ()=>{
    const pixels = document.querySelectorAll('.main div')
    pixels.forEach(pixel =>{
        pixel.style.backgroundColor = 'white'
    })
})
 
function renderEtchASketch(n){
    for(let i = 0; i < n; i++){
        const pixel = document.createElement('div');
        const pixelSize = Math.sqrt(n);
        pixel.style.height = (100/pixelSize) + '%';
        pixel.style.width = (100/pixelSize) + '%';
        main.appendChild(pixel);

        pixel.addEventListener('mouseenter',()=>{
            pixel.style.backgroundColor = selectColor.value;
        })
    }
}
renderEtchASketch(GRID_SIZE_DEFAULT);