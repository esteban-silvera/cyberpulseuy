function SeverityAssessment({ severity, severityRef }) {
  return (
    <section
      ref={severityRef}
      tabIndex={-1}
      className="mt-12 scroll-mt-8 rounded-2xl border
                 border-slate-700 bg-slate-900/80 p-6"
    >
      <h2 className="text-2xl font-bold text-white mb-5">
        Evaluación de gravedad
      </h2>

      <h3 className="text-lg font-semibold text-slate-200 mb-3">
        Justificación del analista
      </h3>

      <p className="text-slate-300 leading-relaxed">
        {severity?.justification?.trim() ||
          'La evaluación de gravedad de este incidente se encuentra pendiente.'}
      </p>

      {severity?.assessedBy && (
        <p
          className="text-sm text-slate-400 mt-5 pt-4
                     border-t border-slate-700"
        >
          Evaluación de {severity.assessedBy}
        </p>
      )}
    </section>
  )
}

export default SeverityAssessment