import css from './Banner.module.css';

export default function Banner() {
    return (
        <section className={css.banner}>
            <div className="container h-100">
                <div className="row h-100 align-items-center">
                    <div className="col-md-6 text-white">

                        <span className={css.badgeCuradoria}>
                            CURADORIA EXCLUSIVA
                        </span>

                        <h1 className={css.titulo}>
                            Descubra seu próximo capítulo.
                        </h1>

                        <p className={css.subtitulo}>
                            Mergulhe em histórias que transformam. Explore nossa
                            seleção premium de obras clássicas e contemporâneas.
                        </p>
                        <div className="d-flex gap-3 mt-4">
                            <button className={css.btnBranco}>
                                EXPLORAR CATÁLOGO
                            </button>
                            <button className={css.btnTransparente}>
                                VER PROMOÇÕES
                            </button>
                        </div>


                    </div>
                </div>
            </div>
        </section>
    )
}