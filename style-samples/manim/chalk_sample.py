# Manim chalkboard style sample: food-safe voiceover 1:51.2 - 2:12.0 (PLA vs PETG heat).
# Render: python -m manim -r 1920,1080 --fps 30 chalk_sample.py ChalkSample
import numpy as np
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
from manim import *

HERE = Path(__file__).parent
FONT = "Ink Free"
CHALK = "#F2EFE6"
YEL = "#F3D86B"
PINK = "#F29C9C"
BLUE = "#9CCBF2"
GRN = "#A8E6A1"


def make_board(path):
    W, H = 1920, 1080
    rng = np.random.default_rng(7)
    base = np.zeros((H, W, 3), np.float32) + np.array([38, 64, 52], np.float32)
    # soft smudges of old erased chalk
    smudge = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(smudge)
    for _ in range(40):
        x, y = rng.integers(0, W), rng.integers(0, H)
        w, h = rng.integers(200, 700), rng.integers(40, 160)
        d.ellipse([x, y, x + w, y + h], fill=int(rng.integers(8, 22)))
    smudge = np.asarray(smudge.filter(ImageFilter.GaussianBlur(60)), np.float32)[..., None]
    base += smudge * 1.2
    base += rng.normal(0, 4, (H, W, 1))  # grain
    # vignette
    yy, xx = np.mgrid[0:H, 0:W]
    r = np.sqrt(((xx - W / 2) / W) ** 2 + ((yy - H / 2) / H) ** 2)
    base *= (1 - 0.55 * r ** 2)[..., None]
    img = Image.fromarray(np.clip(base, 0, 255).astype(np.uint8))
    # wooden frame
    d = ImageDraw.Draw(img)
    for i, c in enumerate([(92, 60, 34), (120, 80, 46), (104, 68, 38)]):
        d.rectangle([i * 8, i * 8, W - 1 - i * 8, H - 1 - i * 8], outline=c, width=10)
    # chalk tray
    d.rectangle([0, H - 40, W, H], fill=(110, 74, 42))
    d.rectangle([300, H - 54, 380, H - 40], fill=(240, 236, 226))
    d.rectangle([420, H - 52, 470, H - 40], fill=(242, 200, 200))
    img.save(path)


def chalk(m, color=CHALK, w=6):
    """Chalk look: slightly rough, semi-opaque stroke with a faint wider halo."""
    m.set_stroke(color, w, opacity=0.92)
    halo = m.copy().set_stroke(color, w * 2.4, opacity=0.12)
    return VGroup(halo, m)


def txt(s, size=56, color=CHALK, **kw):
    return Text(s, font=FONT, font_size=size, color=color, **kw)


class ChalkSample(Scene):
    def construct(self):
        board = HERE / "board.png"
        if not board.exists():
            make_board(board)
        bg = ImageMobject(str(board)).scale_to_fit_height(config.frame_height)
        self.add(bg)

        # ---------- 0.0 "The weak spot is heat."
        title = txt("The weak spot:", 60).to_edge(UP, buff=0.6).shift(LEFT * 1.6)
        heat = txt("HEAT", 84, YEL).next_to(title, RIGHT, buff=0.35).align_to(title, DOWN)
        self.play(Write(title), run_time=0.8)
        self.play(Write(heat), run_time=0.5)
        ul = chalk(Line(heat.get_corner(DL) + DOWN * 0.12, heat.get_corner(DR) + DOWN * 0.12), YEL)
        self.play(Create(ul), run_time=0.2)  # t = 1.5

        # ---------- thermometer (left)
        TX, Y0, Y1 = -4.6, -2.1, 2.2          # tube bottom / top
        tmin, tmax = 60, 220                  # deg F mapped onto the tube

        def ty(f):
            return Y0 + (f - tmin) / (tmax - tmin) * (Y1 - Y0)

        tube = RoundedRectangle(width=0.62, height=Y1 - Y0 + 0.4, corner_radius=0.3).move_to([TX, (Y0 + Y1) / 2 + 0.1, 0])
        bulb = Circle(radius=0.55).move_to([TX, Y0 - 0.55, 0])
        therm = VGroup(chalk(tube), chalk(bulb))
        ticks = VGroup()
        for f in (100, 140, 180, 212):
            ticks.add(chalk(Line([TX - 0.62, ty(f), 0], [TX - 0.34, ty(f), 0]), w=4))
            ticks.add(txt(f"{f}°", 30).next_to([TX - 0.62, ty(f), 0], LEFT, buff=0.1))
        temp = ValueTracker(70)
        fill_col = PINK

        def mercury():
            top = ty(temp.get_value())
            r = Rectangle(width=0.26, height=max(0.01, top - (Y0 - 0.4)), stroke_width=0,
                          fill_color=fill_col, fill_opacity=0.85)
            r.move_to([TX, ((Y0 - 0.4) + top) / 2, 0])
            return r

        merc = always_redraw(mercury)
        mbulb = Circle(radius=0.4, stroke_width=0, fill_color=PINK, fill_opacity=0.85).move_to(bulb)
        self.play(Create(therm), FadeIn(mbulb), run_time=0.8)
        self.add(merc)
        self.play(LaggedStart(*[Write(t) for t in ticks], lag_ratio=0.1), run_time=0.6)  # t = 2.9

        # ---------- 1.5-6.3 "PLA starts to soften around 140F, about 60C"
        pla = txt("PLA", 90, PINK).move_to([0.2, 1.4, 0])
        self.play(Write(pla), temp.animate.set_value(140), run_time=2.0, rate_func=smooth)  # t = 4.9
        mark = chalk(Arrow([TX + 2.9, ty(140), 0], [TX + 0.42, ty(140), 0], buff=0, stroke_width=6,
                           max_tip_length_to_length_ratio=0.15), YEL)
        lab = txt("140°F / 60°C", 50, YEL).next_to(mark, RIGHT, buff=0.15)
        self.play(GrowFromPoint(mark, mark.get_right()), Write(lab), run_time=0.9)
        soft = txt("starts to go soft", 40).next_to(lab, DOWN, buff=0.15, aligned_edge=LEFT)
        self.play(Write(soft), run_time=0.5)  # t = 6.3

        # ---------- 6.4-8.3 "So no hot coffee, and no dishwasher."
        cup_pts = [[-0.7, 0.8, 0], [-0.55, -0.8, 0], [0.55, -0.8, 0], [0.7, 0.8, 0]]
        cup = VMobject().set_points_smoothly([np.array(p) for p in cup_pts]).set_points_as_corners([np.array(p) for p in cup_pts])
        handle = Arc(radius=0.35, start_angle=-PI / 2, angle=PI).move_to([0.92, 0.05, 0])
        steam = VGroup(*[FunctionGraph(lambda x, k=k: 0.08 * np.sin(8 * x + k), x_range=[0, 0.6]).rotate(PI / 2).move_to([-0.3 + 0.3 * k, 1.35, 0]) for k in range(3)])
        cupg = VGroup(cup, handle, steam).move_to([1.4, -1.95, 0])
        cup_c = VGroup(*[chalk(m) for m in cupg])
        self.play(Create(cup_c), run_time=0.6)
        droop = cup_c.copy().apply_function(lambda p: p + np.array([0.18 * np.sin(p[1] * 2), -0.35 * max(0, p[1] + 1.4) ** 1.5 * 0.4, 0]))
        x1 = chalk(Cross(cup_c, stroke_width=0).scale(0.9), PINK, 8)
        self.play(Transform(cup_c, droop), Create(x1), run_time=0.7)
        dw = VGroup(RoundedRectangle(width=1.5, height=1.6, corner_radius=0.12),
                    Line([-0.6, 0.45, 0], [0.6, 0.45, 0]),
                    *[Circle(radius=0.06).move_to([0.2 + 0.2 * i, 0.62, 0]) for i in range(3)]).move_to([4.4, -1.95, 0])
        dw_c = VGroup(*[chalk(m) for m in dw])
        x2 = chalk(Cross(dw_c, stroke_width=0).scale(0.9), PINK, 8)
        self.play(Create(dw_c), run_time=0.4)
        self.play(Create(x2), run_time=0.2)  # t = 8.2
        self.wait(0.2)

        # ---------- 8.5-11.5 "PETG is a cousin of the plastic in water bottles."
        right = VGroup(pla, mark, lab, soft, cup_c, x1, dw_c, x2)
        self.play(FadeOut(right, shift=RIGHT * 0.3), run_time=0.4)
        petg = txt("PETG", 90, BLUE).move_to([3.6, 1.9, 0])
        bottle_pts = [[-0.18, 1.2], [-0.18, 0.95], [-0.45, 0.6], [-0.45, -1.1], [0.45, -1.1], [0.45, 0.6], [0.18, 0.95], [0.18, 1.2], [-0.18, 1.2]]
        bottle = VMobject().set_points_as_corners([np.array([x, y, 0]) for x, y in bottle_pts])
        cap = Rectangle(width=0.44, height=0.22).move_to([0, 1.31, 0])
        label = Rectangle(width=0.9, height=0.5).move_to([0, -0.2, 0])
        bot = VGroup(*[chalk(m, BLUE) for m in (bottle, cap, label)]).move_to([4.6, -0.9, 0])
        cousin = txt("cousin of the plastic\nin water bottles", 40).move_to([0.4, -0.6, 0])
        self.play(Write(petg), run_time=0.8)
        self.play(Create(bot), Write(cousin), run_time=1.4)  # t ~ 11.3
        self.wait(0.4)

        # ---------- 11.7-20.8 "handles more heat, up to ~175F / 80C ... versions made for food contact"
        fill_col = BLUE
        self.play(FadeOut(cousin), temp.animate.set_value(175), mbulb.animate.set_fill(BLUE), run_time=2.4, rate_func=smooth)
        mark2 = chalk(Arrow([TX + 2.9, ty(175), 0], [TX + 0.42, ty(175), 0], buff=0, stroke_width=6,
                            max_tip_length_to_length_ratio=0.15), YEL)
        lab2 = txt("175°F / 80°C", 50, YEL).next_to(mark2, RIGHT, buff=0.15)
        ghost = DashedLine([TX + 0.34, ty(140), 0], [TX + 1.6, ty(140), 0], dash_length=0.12).set_stroke(PINK, 4, 0.8)
        ghost_l = txt("PLA", 32, PINK).next_to(ghost, RIGHT, buff=0.1)
        self.play(GrowFromPoint(mark2, mark2.get_right()), Write(lab2), Create(ghost), Write(ghost_l), run_time=1.2)  # t ~ 15.6
        self.wait(1.4)
        food = txt("some brands: made for\nfood contact", 44, GRN).move_to([1.0, -2.3, 0])
        tick = chalk(VMobject().set_points_as_corners([np.array(p) for p in ([-0.3, 0, 0], [-0.05, -0.28, 0], [0.4, 0.35, 0])]), GRN, 9)
        tick.next_to(food, LEFT, buff=0.3)
        self.play(Write(food), Create(tick), run_time=1.6)  # t ~ 18.6
        self.wait(20.75 - self.renderer.time)
