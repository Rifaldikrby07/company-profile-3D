const container = document.getElementById("three-container");

if (!container) {
    console.error("Container tidak ditemukan!");
} else {

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
        60,
        container.clientWidth / container.clientHeight,
        0.1,
        1000
    );

    camera.position.set(0, 8, 20);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(renderer.domElement);

    // Cahaya
    const light = new THREE.DirectionalLight(0xffffff, 2);
    light.position.set(10, 20, 10);
    scene.add(light);

    const ambient = new THREE.AmbientLight(0xffffff, 1);
    scene.add(ambient);

    // Material gedung
    const buildingMaterial = new THREE.MeshStandardMaterial({
        color: 0x3498db,
        metalness: 0.4,
        roughness: 0.5
    });

    // Gedung utama
    const building = new THREE.Mesh(
        new THREE.BoxGeometry(6, 10, 6),
        buildingMaterial
    );

    building.position.y = 5;
    scene.add(building);

    // Gedung kecil kiri
    const left = new THREE.Mesh(
        new THREE.BoxGeometry(3, 7, 3),
        buildingMaterial
    );

    left.position.set(-5, 3.5, 0);
    scene.add(left);

    // Gedung kecil kanan
    const right = new THREE.Mesh(
        new THREE.BoxGeometry(3, 8, 3),
        buildingMaterial
    );

    right.position.set(5, 4, 0);
    scene.add(right);

    // Jalan
    const road = new THREE.Mesh(
        new THREE.PlaneGeometry(30, 30),
        new THREE.MeshStandardMaterial({
            color: 0x222222
        })
    );

    road.rotation.x = -Math.PI / 2;
    scene.add(road);

    function animate() {

        requestAnimationFrame(animate);

        building.rotation.y += 0.003;
        left.rotation.y += 0.003;
        right.rotation.y += 0.003;

        renderer.render(scene, camera);

    }

    animate();
}