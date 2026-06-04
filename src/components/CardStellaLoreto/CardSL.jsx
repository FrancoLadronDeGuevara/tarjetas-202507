import style from "./CardSL.module.css";

const CardSL = () => {
    return (
    <article className={style.card}>
    <img
        className={style.img}
        src="https://avatars.githubusercontent.com/u/84411409?s=400&u=028d4ba7a0cd6e8472a6aef8ce9919c8d51a423a&v=4"
        alt="Foto de Stella"
    />
    <h4 className={style.name}>Stella Maris Loreto</h4>
    <h5 className={style.job}>
        QA Tester Jr. 
        <br/>
        Frontend Developer en formación
        <br/>
        Diseñadora UX/UI 
    </h5>
    <p className={style.description}>
        Entre el diseño, el código y la creatividad.
        Lectora y ex profesora de gimnasia, en constante aprendizaje y crecimiento personal.
    </p>
    </article>
    );
};

export default CardSL;