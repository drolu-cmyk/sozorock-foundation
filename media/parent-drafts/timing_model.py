import onnx
from onnx import helper, TensorProto
from pathlib import Path
model=onnx.load("ref/Kokoro.onnx")
node=next(x for x in model.graph.node if x.name=='/encoder/Clip')


out=helper.make_tensor_value_info(node.output[0],TensorProto.FLOAT,None)
model.graph.output.append(out)
onnx.save(model,'ref/WithTiming.onnx')
