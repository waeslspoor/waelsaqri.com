document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    menuToggle.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        menuToggle.classList.toggle('active');
    });

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const bgContainer = document.getElementById('bg-3d');
    if (bgContainer) bgContainer.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCnt = 5000;
    const posArray = new Float32Array(particlesCnt * 3);

    for(let i = 0; i < particlesCnt * 3; i++) posArray[i] = (Math.random() - 0.5) * 10;

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.005,
        color: 0xff4d4d
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 3;

    const shapeContainer = document.getElementById('shape-3d-about');
    let shapeScene, shapeCamera, shapeRenderer, shapeMesh;

    if (shapeContainer) {
        shapeScene = new THREE.Scene();
        shapeCamera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
        shapeRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        shapeRenderer.setSize(300, 300);
        shapeContainer.appendChild(shapeRenderer.domElement);

        const geometry = new THREE.BoxGeometry(1, 1, 1);
        const material = new THREE.MeshBasicMaterial({ color: 0xe63946, wireframe: true });
        shapeMesh = new THREE.Mesh(geometry, material);
        shapeScene.add(shapeMesh);
        shapeCamera.position.z = 2;
    }

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = event.clientX / window.innerWidth - 0.5;
        mouseY = event.clientY / window.innerHeight - 0.5;
    });

    function animate() {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y = mouseX * 0.5;
        particlesMesh.rotation.x = -mouseY * 0.5;

        if (shapeMesh) {
            shapeMesh.rotation.x += 0.01;
            shapeMesh.rotation.y += 0.01;
        }

        renderer.render(scene, camera);
        if (shapeRenderer) shapeRenderer.render(shapeScene, shapeCamera);
    }

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    animate();
});