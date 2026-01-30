.galeria-hero {
    background: #001F3F;
    color: white;
    text-align: center;
    padding: 6rem 2rem 4rem;
}

.galeria-hero h1 {
    font-size: 2.8rem;
    margin-bottom: 1rem;
}

.galeria-hero p {
    font-size: 1.3rem;
    max-width: 800px;
    margin: 0 auto;
}

.galeria {
    padding: 5rem 2rem;
    background: #f8f9fa;
}

.galeria-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
}

.galeria-item {
    position: relative;
    overflow: hidden;
    border-radius: 12px;
    box-shadow: 0 6px 20px rgba(0,0,0,0.1);
    transition: transform 0.4s ease, box-shadow 0.4s ease;
}

.galeria-item:hover {
    transform: scale(1.05);
    box-shadow: 0 12px 30px rgba(0,0,0,0.15);
}

.galeria-item img {
    width: 100%;
    height: 280px;
    object-fit: cover;
    display: block;
    transition: transform 0.5s ease;
}

.galeria-item:hover img {
    transform: scale(1.1);
}

.overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 31, 63, 0.75);
    color: white;
    padding: 1.2rem;
    text-align: center;
    transform: translateY(100%);
    transition: transform 0.4s ease;
}

.galeria-item:hover .overlay {
    transform: translateY(0);
}

.overlay p {
    margin: 0;
    font-weight: bold;
    font-size: 1.1rem;
}

@media (max-width: 768px) {
    .galeria-grid {
        grid-template-columns: 1fr;
    }
    .galeria-item img {
        height: 240px;
    }
}