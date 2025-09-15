export function WelcomeSection() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 text-balance">
              Bienvenidos al Liceo Patria
            </h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Somos una institución educativa comprometida con la formación integral de nuestros estudiantes, basada en
              los valores de <strong className="text-[#E85A2B]">Patria, Ciencia y Virtud</strong>.
            </p>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Nuestro lema "Un lema que marca la diferencia" refleja nuestro compromiso con la excelencia académica y la
              formación de ciudadanos íntegros, preparados para enfrentar los desafíos del futuro.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Con más de décadas de experiencia en educación, continuamos siendo referente en la región por nuestra
              calidad educativa y nuestros valores institucionales.
            </p>
          </div>
          <div className="relative">
            <img
              src="/students-in-school-uniforms-studying-together-in-c.jpg"
              alt="Estudiantes del Liceo Patria"
              className="rounded-lg shadow-lg w-full h-auto"
            />
            <div className="absolute -bottom-4 -right-4 bg-[#E85A2B] text-white p-4 rounded-lg shadow-lg">
              <p className="font-bold text-lg">50+</p>
              <p className="text-sm">Años de experiencia</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
