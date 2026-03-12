particlesJS("particles-js", {
  particles: {
    number: { value: 80 },
    size: { value: 3 },
    move: { speed: 2 },
    line_linked: { enable: true }
  }
});

AOS.init();
const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {
const update = () => {
const target = +counter.getAttribute('data-target');
const c = +counter.innerText;

const increment = target / 100;

if(c < target){
counter.innerText = Math.ceil(c + increment);
setTimeout(update,20);
}else{
counter.innerText = target;
}
};

update();
});
<script>

const params = new URLSearchParams(window.location.search);

const course = params.get("course");

if(course){

document.getElementById("courseSelect").value = course;

}

</script>