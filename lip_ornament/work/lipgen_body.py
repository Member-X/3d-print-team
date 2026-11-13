# Stage 2: closed outer body as an implicit field, approximately a distance field so marching cubes is clean.
import numpy as np

def grad2(a, h):
    gx, gz = np.gradient(a, h, h)
    return np.sqrt(gx * gx + gz * gz)

def body_field(F, Ys, back_rise=12.1, band=4.0):
    sdO = F['sdO'].astype(np.float32)
    h = float(F['X'][1] - F['X'][0])
    phiL = np.maximum(F['phiL'], 0).astype(np.float32)
    base = F['base'].astype(np.float32)
    A = F['A'].astype(np.float32)
    phib = F['phib_n'].astype(np.float32)
    gL = grad2(phiL, h).astype(np.float32) + 1e-4
    gB = grad2(phib, h).astype(np.float32) + 1e-6
    nx, nz = sdO.shape
    out = np.empty((nx, len(Ys), nz), np.float32)
    for j, Y in enumerate(Ys):
        if Y > band:
            q = (Y - band) / back_rise
            f = (q * q - phib) / np.sqrt((2 * q / back_rise) ** 2 + gB * gB)
        elif Y < -band:
            d = -Y
            e = np.maximum(d - base, 0) / A
            f = (e * e - phiL) / np.sqrt((2 * e / A) ** 2 + gL * gL)
            f = np.where(d <= base, np.minimum(-(base - d), f), f)
        else:
            f = sdO
        out[:, j, :] = np.maximum(sdO, f)
    return out
