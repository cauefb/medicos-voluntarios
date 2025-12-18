import Email from "../../assets/email.png"
import Telefone from "../../assets/telefone.png"
import Localizacao from "../../assets/localizacao.png"
import Logo from "../../assets/logo.png"
import F from "./Footer.module.scss"

export default function Footer() {
  return (
    <footer className={F.footer}>
        <section className={F.footerCima}>
            <section className={F.footerMain}>
                <div className={F.titulo}>
                    <img src={Logo} alt="Imagem de um coração" />
                    <h1>Médicos & Dentistas</h1>
                </div>
                <p>Saúde e cuidado sem barreiras para toda comunidade.</p>
            </section>
            <section className={F.contato}>
                <h3>Contato</h3>
                <div className={F.linkRedes}>
                    <div className={F.card}>
                        <img src={Email} alt="Icone de um email" />
                        <p>contato@medico-dentista.org</p>
                    </div>
                    <div className={F.card}>
                        <img src={Telefone} alt="Icone de um telefone" />
                        <p>(11) 3000-0000</p>
                    </div>
                    <div className={F.card}>
                        <img src={Localizacao} alt="Icone de um mapa" />
                        <p>São Paulo, Brasil</p>
                    </div>
                </div>
            </section>
            <section className={F.social}>
                <div className={F.linkRedes}>
                    <h3>Redes Sociais </h3>
                    <a href="">Facebook</a>
                    <a href="">Instagram</a>
                    <a href="">LinkedIn</a>
                </div>
            </section>
        </section>

        <div className={F.legenda}>
            <p>© 2025 Médicos e Dentistas pela Comunidade. Todos os direitos reservados.</p>
        </div>
    </footer>
  )
}
