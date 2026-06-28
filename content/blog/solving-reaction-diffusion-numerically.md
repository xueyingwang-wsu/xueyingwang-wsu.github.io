---
title: "Solving a reaction–diffusion model numerically"
date: "2026-02-11"
excerpt: "A short, practical recipe for discretizing a 1D reaction–diffusion equation with method-of-lines."
tags: ["Computation", "Tutorial"]
---

Suppose we want to simulate the scalar reaction–diffusion equation

$$
\partial_t u = D\,\partial_{xx} u + f(u), \qquad x \in (0, L),
$$

with no-flux boundary conditions. The cleanest practical approach is the
**method of lines**: discretize in space, then hand the resulting system of
ODEs to a stiff solver.

## Spatial discretization

On a uniform grid $x_i = i\,\Delta x$ we approximate the Laplacian with a
standard second-order central difference,

$$
\partial_{xx} u(x_i) \approx \frac{u_{i-1} - 2u_i + u_{i+1}}{\Delta x^2}.
$$

No-flux boundaries are handled with ghost points, which reduce to reflecting the
interior value at each end.

## Time integration

The diffusion term makes the ODE system **stiff**, so an explicit method would
force tiny time steps. Use an implicit or adaptive stiff integrator instead:

```python
import numpy as np
from scipy.integrate import solve_ivp

D, L, N = 0.1, 10.0, 200
dx = L / (N - 1)

def f(u):            # logistic reaction term
    return u * (1 - u)

def rhs(t, u):
    lap = np.empty_like(u)
    lap[1:-1] = (u[:-2] - 2*u[1:-1] + u[2:]) / dx**2
    lap[0]  = 2*(u[1]  - u[0])  / dx**2   # no-flux
    lap[-1] = 2*(u[-2] - u[-1]) / dx**2   # no-flux
    return D*lap + f(u)

u0 = np.exp(-((np.linspace(0, L, N) - 1)**2))
sol = solve_ivp(rhs, (0, 40), u0, method="BDF", t_eval=np.linspace(0, 40, 200))
```

The result is a travelling front whose speed approaches the classical
$c^* = 2\sqrt{D f'(0)}$ as the simulation settles — a satisfying check that the
discretization is faithful to the continuous dynamics.
