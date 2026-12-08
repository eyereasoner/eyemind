// Answers: each instance of a query() that holds.
struct('le:answer', 'veredictos', 'casos de prueba', 'solicitud de prueba', 'concedido')
struct('le:answer', 'veredictos', 'casos de prueba', 'caso en el límite', 'denegado')
struct('le:answer', 'importes', 'casos de prueba', 'solicitud de prueba', 1234568)
struct('le:answer', 'importes', 'casos de prueba', 'caso en el límite', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'veredictos', A, B, C), [struct('le:answer', 'veredictos', 'casos de prueba', 'solicitud de prueba', 'concedido'), struct('le:answer', 'veredictos', 'casos de prueba', 'caso en el límite', 'denegado')])
called(recibe_el_veredicto('casos de prueba', D, E), [recibe_el_veredicto('casos de prueba', 'solicitud de prueba', 'concedido'), recibe_el_veredicto('casos de prueba', 'caso en el límite', 'denegado')])
called(struct('le:answer', 'importes', F, G, H), [struct('le:answer', 'importes', 'casos de prueba', 'solicitud de prueba', 1234568), struct('le:answer', 'importes', 'casos de prueba', 'caso en el límite', 0)])
called(struct('recibe_un_complemento_de_centésimas_de_céntimo_de_euro', 'casos de prueba', I, J), [struct('recibe_un_complemento_de_centésimas_de_céntimo_de_euro', 'casos de prueba', 'solicitud de prueba', 1234568), struct('recibe_un_complemento_de_centésimas_de_céntimo_de_euro', 'casos de prueba', 'caso en el límite', 0)])
