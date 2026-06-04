import style from "./CardFG.module.css";

const CardFG = () => {
  return (
    <article className={style.card}>
      <img
        className={style.img}
        src="https://avatars.githubusercontent.com/u/124011487?v=4"
        alt=""
      />
      <h4 className={style.name}>Franco Guevara</h4>
      <h5 className={style.job}>Docente, Programador Junior</h5>
      <p className={style.description}>~ Gamer, Cinéfilo y Músico ~</p>
    </article>
  );
};

export default CardFG;
