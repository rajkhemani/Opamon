from manim import *

class Explainer(Scene):
    def construct(self):
        title = Text('LUXOR9 Brain Factory')
        self.play(Write(title))
        self.wait(1)
