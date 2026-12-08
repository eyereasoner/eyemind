// Answers: each instance of a query() that holds.
struct('le:answer', 'veredictos', 'casos de teste', 'pedido de teste', 'concedido')
struct('le:answer', 'veredictos', 'casos de teste', 'caso no limite', 'recusado')
struct('le:answer', 'montantes', 'casos de teste', 'pedido de teste', 1234568)
struct('le:answer', 'montantes', 'casos de teste', 'caso no limite', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'veredictos', A, B, C), [struct('le:answer', 'veredictos', 'casos de teste', 'pedido de teste', 'concedido'), struct('le:answer', 'veredictos', 'casos de teste', 'caso no limite', 'recusado')])
called(recebe_o_veredicto('casos de teste', D, E), [recebe_o_veredicto('casos de teste', 'pedido de teste', 'concedido'), recebe_o_veredicto('casos de teste', 'caso no limite', 'recusado')])
called(struct('le:answer', 'montantes', F, G, H), [struct('le:answer', 'montantes', 'casos de teste', 'pedido de teste', 1234568), struct('le:answer', 'montantes', 'casos de teste', 'caso no limite', 0)])
called(struct('recebe_um_complemento_de_centésimos_de_cêntimo_de_euro', 'casos de teste', I, J), [struct('recebe_um_complemento_de_centésimos_de_cêntimo_de_euro', 'casos de teste', 'pedido de teste', 1234568), struct('recebe_um_complemento_de_centésimos_de_cêntimo_de_euro', 'casos de teste', 'caso no limite', 0)])
