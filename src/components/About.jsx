import CardAbout from "../ui/CardAbout";
import aboutMain from '../assets/aboutCard.png';
import './About.css';

export default function About() {
    return (
        <section className="about">
            <div className="about-cards">
                <CardAbout />
                <CardAbout />
                <CardAbout />
            </div>

            <div className="about-main">
                <img className="about-main__img" src={aboutMain} alt="aboutMain" />
                <div className="about-main__text">
                    <h2 className="about-title">Максимальная белизна</h2>
                    <p>
                        Для повышения белизны, гладкости и мягкости в состав бумажной массы вводят белые
                        минеральные вещества: мел, тальк, каолин и др. Эта операция называется наполнением.
                    </p>
                    <p>
                        Отлив бумажного листа осуществляют на бумагоделательной машине, важнейшей частью
                        которой является непрерывно движущаяся (как транспортер) металлическая или капроновая
                        сетка.
                    </p>
                </div>
            </div>
        </section>
    )
}