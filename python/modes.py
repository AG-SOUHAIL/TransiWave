import numpy as np
from scipy.constants import c, mu_0
from scipy.special import jnp_zeros

ETA0 = mu_0 * c                 # impédance du vide (ohms)
P11 = jnp_zeros(1, 1)[0]        # 1.8412 pour le mode TE11

def fc_te11(a):
    """Fréquence de coupure (Hz), a = rayon en m."""
    return P11 * c / (2 * np.pi * a)

def beta_te11(f, a):
    """Constante de phase (rad/m), valable pour f > fc."""
    k = 2 * np.pi * f / c
    return k * np.sqrt(1 - (fc_te11(a) / f) ** 2)

def z_te11(f, a):
    """Impédance d'onde (ohms), valable pour f > fc."""
    return ETA0 / np.sqrt(1 - (fc_te11(a) / f) ** 2)

if __name__ == "__main__":
    f = 9.75e9
    for a in (0.010, 0.011):
        print(f"a = {a*1000:.0f} mm : fc = {fc_te11(a)/1e9:.2f} GHz, "
              f"beta = {beta_te11(f, a):.1f} rad/m, Z = {z_te11(f, a):.0f} ohms")
    z1, z2 = z_te11(f, 0.010), z_te11(f, 0.011)
    print(f"S11 (saut brusque) = {20*np.log10(abs((z2 - z1) / (z2 + z1))):.1f} dB")