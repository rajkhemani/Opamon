
import gradio as gr
import spaces

@spaces.GPU(duration=120)
def generate(image, prompt, seed):
    # Connect Wan 2.2 TI2V-5B Diffusers pipeline here.
    # Keep this Space for one approved hero shot only.
    raise gr.Error("Connect Wan 2.2 pipeline in workers/hf_space/app.py before live use.")

demo = gr.Interface(
    fn=generate,
    inputs=[gr.Image(type="filepath", label="Keyframe"), gr.Textbox(label="Prompt"), gr.Number(value=9001, label="Seed")],
    outputs=gr.Video(label="Hero shot"),
    title="LUXOR9 ZeroGPU Hero Shot"
)
demo.launch()
