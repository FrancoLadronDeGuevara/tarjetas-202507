import style from "./CardPrueba.module.css";

const CardPrueba = () => {
  return (
    <article className={style.card}>
      <img
        className={style.img}
        src="https://thumbs.dreamstime.com/b/peque%C3%B1o-gatito-lindo-hermoso-meowing-y-que-sonr%C3%ADe-31496658.jpg"
        alt=""
      />
      <h4 className={style.name}>Card de Prueba</h4>
      <h5 className={style.job}>En Desarrollo</h5>
      <p className={style.description}>~ Solamente para testing ~</p>
    </article>
  );
};

export default CardPrueba;
