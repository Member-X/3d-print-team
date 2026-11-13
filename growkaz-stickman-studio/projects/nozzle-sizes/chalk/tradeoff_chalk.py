# Chalkboard segment for nozzle-sizes, chapter 4 "The Tradeoff: More Filament".
# Replaces shot e01 (219.752 s -> 292.542 s, 72.79 s). Times below are seconds from the segment start.
# Render: python -m manim -r 1920,1080 --fps 24 --disable_caching tradeoff_chalk.py Tradeoff
import sys
from pathlib import Path
import numpy as np
from manim import *

sys.path.insert(0, r"H:\ClaudeStuff\3d-print-team\style-samples\manim")
from chalk_sample import make_board  # same board texture as the approved sample

HERE = Path(__file__).parent
FONT = "Ink Free"
CHALK, YEL, PINK, BLUE, GRN, ORNG = "#F2EFE6", "#F3D86B", "#F29C9C", "#9CCBF2", "#A8E6A1", "#F5B27A"
DUR = 72.79


def txt(s, size=46, color=CHALK, **kw):
    return Text(s, font=FONT, font_size=size, color=color, **kw)


def chalk(m, color=CHALK, w=6):
    m.set_stroke(color, w, opacity=0.92)
    return VGroup(m.copy().set_stroke(color, w * 2.4, opacity=0.12), m)


class Tradeoff(Scene):
    def at(self, t):
        dt = t - self.renderer.time
        if dt > 0.01:
            self.wait(dt)

    def construct(self):
        board = HERE / "board.png"
        if not board.exists():
            make_board(board)
        self.add(ImageMobject(str(board)).scale_to_fit_height(config.frame_height))

        # ---------- title (0.15-8.3)
        num = txt("4", 54, YEL); ring = chalk(Circle(radius=0.42), YEL).move_to(num)
        title = txt("The Tradeoff: More Filament", 64)
        head = VGroup(VGroup(ring, num), title).arrange(RIGHT, buff=0.4).to_edge(UP, buff=0.8)
        sub = txt("chapter 4 of 10", 30, "#B9C7B9").next_to(title, DOWN, buff=0.12, aligned_edge=LEFT)
        self.play(Create(ring), Write(num), Write(title), run_time=1.0)
        self.play(FadeIn(sub), run_time=0.3)
        self.at(2.05)
        claim = txt("bigger nozzle = more filament", 56, YEL).move_to(UP * 0.6)
        self.play(Write(claim), run_time=1.2)
        self.at(4.15)
        real = txt("a real print I sliced  (model + supports)", 42).next_to(claim, DOWN, buff=0.5)
        self.play(Write(real), run_time=1.4)
        self.at(7.9)
        self.play(FadeOut(claim), FadeOut(real), FadeOut(sub), head.animate.scale(0.55).to_corner(UL, buff=0.75), run_time=0.45)

        # ---------- the table (8.35-21.4)
        X0, X1, X2 = -4.6, -1.5, 1.8
        ys = [1.3, 0.55, -0.2, -0.95]
        hdr1 = VGroup(txt("0.4 nozzle", 46, GRN), txt("0.2 mm layers", 30, GRN)).arrange(DOWN, buff=0.08).move_to([X1, 2.3, 0])
        hdr2 = VGroup(txt("0.6 nozzle", 46, BLUE), txt("0.3 mm layers", 30, BLUE)).arrange(DOWN, buff=0.08).move_to([X2, 2.3, 0])
        labels = [txt(s, 40) for s in ("Model", "Supports", "Total", "Time")]
        for l, y in zip(labels, ys):
            l.move_to([X0, y, 0], aligned_edge=LEFT).shift(LEFT * 1.6)
        rule2 = chalk(Line([-6.4, ys[2] - 0.4, 0], [3.4, ys[2] - 0.4, 0]), CHALK, 3)
        c1 = [txt(s, 44, GRN).move_to([X1, y, 0]) for s, y in zip(("103.38 g", "17.15 g", "120.54 g", "7h 31m"), ys)]
        c2 = [txt(s, 44, BLUE).move_to([X2, y, 0]) for s, y in zip(("156.60 g", "20.82 g", "177.41 g", "6h 02m"), ys)]
        self.play(Write(hdr1), LaggedStart(*[Write(l) for l in labels], lag_ratio=0.15), run_time=1.4)
        self.play(Write(c1[0]), run_time=0.6); self.play(Write(c1[1]), Create(rule2), run_time=0.6)
        self.at(11.6); self.play(Write(c1[2]), run_time=0.7)
        self.at(13.2); self.play(Write(c1[3]), run_time=0.8)
        self.at(15.15)
        self.play(Write(hdr2), run_time=0.9)
        self.play(Write(c2[0]), run_time=0.6); self.play(Write(c2[1]), run_time=0.6)
        self.at(18.6); self.play(Write(c2[2]), run_time=0.7)
        self.at(19.8); self.play(Write(c2[3]), run_time=0.8)

        # ---------- results (21.45-39.6)
        self.at(22.2)
        t_box = chalk(SurroundingRectangle(VGroup(c1[3], c2[3]), buff=0.18, corner_radius=0.15), GRN, 5)
        t_res = txt("1h 29m faster", 36, GRN).next_to(t_box, DOWN, buff=0.06)
        self.play(Create(t_box), Write(t_res), run_time=1.0)
        self.at(24.6)
        g_box = chalk(SurroundingRectangle(VGroup(c1[2], c2[2]), buff=0.15, corner_radius=0.15), PINK, 5)
        g_res = txt("+56.87 g", 44, PINK).next_to(g_box, RIGHT, buff=0.25).shift(UP * 0.18)
        self.play(Create(g_box), Write(g_res), run_time=1.0)
        self.at(26.6)
        pct = txt("(+47%)", 38, PINK).next_to(g_res, DOWN, buff=0.08, aligned_edge=LEFT)
        self.play(Write(pct), run_time=0.6)
        self.at(29.9)
        note = txt("the extra goes into thicker walls + top & bottom layers", 30, YEL).move_to([0, -2.28, 0])
        self.play(Write(note), run_time=1.6)
        self.at(34.2)
        note2 = txt("(the same filament that makes it stronger)", 26, YEL).next_to(note, DOWN, buff=0.06)
        self.play(FadeIn(note2), run_time=0.5)
        self.at(35.6)
        fifth = txt("only about 20% faster, because my printer is already fast", 28, GRN).next_to(note2, DOWN, buff=0.1)
        self.play(Write(fifth), run_time=1.6)

        # ---------- is it worth it? (39.65-54.1)
        self.at(39.4)
        self.play(*[FadeOut(m) for m in [hdr1, hdr2, *labels, rule2, *c1, *c2, t_box, t_res, g_box, g_res, pct, note, note2, fifth]], run_time=0.5)
        q = txt("So is it worth it?", 64, YEL).move_to(UP * 2.0)
        self.play(Write(q), run_time=1.0)
        self.at(41.2)
        cost = txt("56.87 g  ×  $20 per kg  =  about $1.14", 50).move_to(UP * 0.75)
        self.play(Write(cost), run_time=1.8)
        self.at(45.6)
        under = chalk(Line(cost.get_corner(DR) + LEFT * 1.6 + DOWN * 0.12, cost.get_corner(DR) + DOWN * 0.12), YEL, 6)
        dollar = txt("a little over a dollar", 34, YEL).next_to(cost, DOWN, buff=0.2).align_to(cost, RIGHT)
        self.play(Create(under), Write(dollar), run_time=0.7)
        self.at(46.6)
        yes = VGroup(txt("bracket / tool holder", 44, GRN), txt("1.5 h back + tougher part", 32, GRN)).arrange(DOWN, buff=0.1).move_to([-3.4, -1.6, 0])
        tick = chalk(VMobject().set_points_as_corners([np.array(p) for p in ([-0.3, 0, 0], [-0.05, -0.28, 0], [0.4, 0.35, 0])]), GRN, 9).next_to(yes, LEFT, buff=0.3)
        self.play(Write(yes), Create(tick), run_time=1.4)
        self.at(51.4)
        no = VGroup(txt("shelf decoration", 44, PINK), txt("probably not", 32, PINK)).arrange(DOWN, buff=0.1).move_to([3.6, -1.6, 0])
        x = chalk(VGroup(Line([-0.28, 0.28, 0], [0.28, -0.28, 0]), Line([-0.28, -0.28, 0], [0.28, 0.28, 0])), PINK, 9).next_to(no, LEFT, buff=0.3)
        self.play(Write(no), Create(x), run_time=1.2)

        # ---------- less weight, the right way (54.15-72.79)
        self.at(53.9)
        self.play(*[FadeOut(m) for m in [q, cost, under, dollar, yes, tick, no, x]], run_time=0.4)
        q2 = txt("Want the speed without the extra weight?", 50, YEL).move_to(UP * 2.2)
        self.play(Write(q2), run_time=1.4)
        self.at(56.6)
        keep = txt("1.  keep your walls at two", 48, GRN).move_to([-6.3, 1.0, 0], aligned_edge=LEFT)
        self.play(Write(keep), run_time=1.1)
        self.at(57.9)
        # one wall with a gap that goes straight through
        wall = VGroup(*[RoundedRectangle(width=2.2, height=0.3, corner_radius=0.15) for _ in range(5)]).arrange(DOWN, buff=0.04).move_to([5.1, 0.35, 0])
        wall_c = VGroup(*[chalk(w, BLUE, 4) for w in wall])
        lbl = txt("one wall", 30, BLUE).next_to(wall_c, UP, buff=0.15)
        self.play(Create(wall_c), Write(lbl), run_time=1.0)
        self.at(59.7)
        gap = chalk(Line(wall.get_top() + UP * 0.25 + LEFT * 0.2, wall.get_bottom() + DOWN * 0.25 + RIGHT * 0.2), PINK, 8)
        gap_l = txt("a gap goes\nstraight through", 26, PINK).next_to(wall_c, DOWN, buff=0.2)
        self.play(Create(gap), Write(gap_l), run_time=0.9)
        self.at(61.6)
        infill = txt("2.  try a little less infill", 48, GRN).next_to(keep, DOWN, buff=0.55, aligned_edge=LEFT)
        self.play(Write(infill), run_time=1.1)
        self.at(65.4)
        weigh = txt("3.  check the weight in your slicer", 48, GRN).next_to(infill, DOWN, buff=0.55, aligned_edge=LEFT)
        self.play(Write(weigh), run_time=1.2)
        self.at(67.7)
        prof = txt("and make sure the 0.6 profile didn't quietly raise\nyour wall count or infill", 36, YEL).move_to([0, -2.85, 0])
        self.play(Write(prof), run_time=2.0)
        self.at(DUR - 0.05)
