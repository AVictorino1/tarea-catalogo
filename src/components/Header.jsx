function Header({businessName, isOpen}){

    return(
        <>
            <header className="site-header">
            <div className="container header-content">
                <a href="#"><h1 className="logo">
                    {businessName}{" "}
                    <span className={isOpen ? "abierto" : "cerrado"}>
                    {isOpen ? "Abierto" : "Cerrado"}
                    </span>
                    </h1>
                </a>
                
                <nav className="nav">
                    <a className="nav-link" href="#">Menú</a>
                    <a className="nav-link" href="#">Contacto</a>
                    <a className="order-pill" href="#">Pedido · <span className="order-count">0</span></a>
                </nav>
            </div>
            </header>
            

        </>
    )
}

export default Header;