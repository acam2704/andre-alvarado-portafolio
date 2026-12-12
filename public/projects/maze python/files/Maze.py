import json
import numpy as np
import random
import pygame
from functools import partial
import os
import psutil
import copy
import time
from collections import deque

class LoggerMixin:
    def log(self, msg, nivel='INFO'):
        print(f'[{nivel}], {self.__class__.__name__}: {msg}')
    pass

class Button:
    def __init__(
            self,
            x, y,
            width, height,
            text,
            base_color, hover_color,
            condition=lambda:False,
            text_font="Arial", text_size=22
    ):
        self.rect = pygame.Rect(x, y, width, height)
        self.position = (x, y)
        self.dimensions = (width, height)
        self.text = text
        self.color_base = base_color
        self.color_hover = hover_color
        self.font = pygame.font.SysFont(text_font, text_size)
        self.active = condition

    def change_position(self, x, y):
        self.rect = pygame.Rect(x, y, *self.dimensions)
    def change_dimensions(self, width, height):
        self.rect = pygame.Rect(*self.position, width, height)
    def draw(self, main_screen):
        hover = self.rect.collidepoint(pygame.mouse.get_pos())

        pygame.draw.rect(
            main_screen,
            self.color_hover if (hover or self.active()) else self.color_base,
            self.rect,
            border_radius=8
        )

        txt_surf = self.font.render(
            self.text,
            True,
            (255, 255, 255)
        )

        main_screen.blit(
            txt_surf,
            (
                self.rect.centerx - txt_surf.get_width() // 2,
                self.rect.centery - txt_surf.get_height() // 2
            )
        )
    def is_pressed(self, event):
        if event.type == pygame.MOUSEBUTTONDOWN and event.button == 1:
            if self.rect.collidepoint(event.pos):
                return True
        return False

class Screen(LoggerMixin):
    def __init__(
            self,
            width, height,
            cell_width, cell_height,
            cell_width_qua, cell_height_qua,
            state,
            screen_pos
    ):
        is_explicit_width = isinstance(width, int)
        is_explicit_height = isinstance(height, int)
        self.screen_data = {
            'width': width if is_explicit_width else cell_width_qua*cell_width,
            'height': height if is_explicit_height else cell_height_qua*cell_height,
            'cell_width': cell_width,
            'cell_height': cell_height,
            'screen_cell_width_qua': cell_width_qua,
            'screen_cell_height_qua': cell_height_qua
        }
        self.current_state = state
        self.screen_pos = screen_pos
        self.screen = pygame.display.set_mode((
            self.screen_data['width'],
            self.screen_data['height']
        ))
        os.environ['SDL_VIDEO_WINDOW_POS'] = screen_pos
        self.log('Pantalla Inicializada')
    def change_state(self, new_state):
        self.log(f"Cambiando estado de juego: {new_state}")
        self.current_state = new_state
    def change_screen_dimensions(self):
        self.screen = pygame.display.set_mode((
            self.screen_data['width'], self.screen_data['height']
        ))
        self.log('Dimensiones Actualizadas')
    pass

class MazeScreen(Screen):
    def __init__(self, width, height, cell_width, cell_height,  cell_width_qua, cell_height_qua, state, screen_pos='center'):
        super().__init__(width, height, cell_width, cell_height,  cell_width_qua, cell_height_qua, state, screen_pos)
        solid_maze = [
            [1 for _ in range(self.screen_data['screen_cell_width_qua'])]
            for _ in range(self.screen_data['screen_cell_height_qua'])
        ]
        self.default_block_colors = [(30, 30, 42),(74, 74, 96),(46, 204, 113),(115, 40, 40),(76, 110, 105),(200, 200, 200)]

        self.player_data = {
            # Preferencias
            'trail_on': True,
            'color': 'red',

            # Datos del Juego
            'pos': pygame.math.Vector2(
                self.screen_data['cell_width'],
                self.screen_data['cell_height']
            ),
            'start_pos': (1, 1),
            'final_pos': (self.screen_data['height']-2, self.screen_data['width']-2),
            'positions': [(1, 1)],
            'steps': 0
        }
        self.game_data = {
            # Ajustes del Nivel
            'algorithm': 'Prim',
            'difficulty': 'Normal',
            'shortcuts': False,

            # Datos del Juego
            'solid_maze': copy.deepcopy(solid_maze),
            'binary_maze': np.array(copy.deepcopy(solid_maze)),

            # Algoritmo de Busqueda Tosca
            'DFS': False,
            'DFS_path': [],

            # Algoritmo de Busqueda a Profundidad
            'BFS': False,
            'BFS_path': [],

            # Rendimiento del Juego
            'CPU_usage': 0,
            'RAM_usage': 0,
            'clock': pygame.time.Clock()
        }
        self.movements = {
            pygame.K_s: (0,  1),    pygame.K_DOWN:  (0,  1),
            pygame.K_w: (0, -1),    pygame.K_UP:    (0, -1),
            pygame.K_d: ( 1, 0),    pygame.K_LEFT:  ( 1, 0),
            pygame.K_a: (-1, 0),    pygame.K_RIGHT: (-1, 0)
        }
        self.maze_generators = {
            'Prim': self.generate_prim_maze,
            'Backtracker': self.generate_recursive_backtacker_maze
        }
        self.difficulties = {
            'Easy': {
                'screen_dimensions': [(10, 23), (10, 20)],
                'type_block': [
                    [(30, 30, 42),(74, 74, 96),(46, 204, 113),(115, 40, 40),(76, 110, 105),(200, 200, 200)],
                    [(20, 20, 30),(60, 60, 80),(50, 220, 120),(130, 50, 50),(90, 120, 115),(220, 220, 220)],
                    [(40, 30, 30),(90, 70, 70), (40, 190, 100),(140, 60, 60),(70, 100, 110),(210, 210, 210)],
                    [(25, 35, 45),(70, 85, 100),(60, 210, 130),(120, 45, 45),(80, 115, 110),(190, 190, 190)],
                    [(35, 25, 40),(80, 65, 90),(45, 200, 110),(125, 55, 55),(85, 105, 115),(230, 230, 230)],
                ],
            },
            'Normal': {
                'screen_dimensions': [(23,45), (20,30)],
                'type_block': [
                    [(25,30,48),(65,75,105),(38,220,110),(130,45,45),(65,120,115),(210,210,210)],
                    [(18,22,35),(55,65,90),(42,235,125),(140,55,55),(75,130,125),(225,225,225)],
                    [(32,25,38),(75,60,95),(35,205,105),(145,50,50),(60,110,120),(215,215,215)],
                    [(20,32,45),(60,80,105),(45,215,120),(135,48,48),(70,125,120),(205,205,205)],
                    [(28,22,42),(70,55,90),(40,225,115),(150,60,60),(80,115,125),(230,230,230)]
                ]
            },
            'Hard': {
                'screen_dimensions': [(45,67), (30,36)],
                'type_block': [
                    [(15,15,22),(45,45,65),(30,210,100),(160,40,40),(50,100,105),(180,180,180)],
                    [(12,15,25),(40,50,75),(240,160,40),(170,50,50),(55,90,115),(190,190,190)],
                    [(20,15,25),(60,45,75),(50,220,150),(150,45,60),(60,90,110),(170,170,170)],
                    [(15,22,18),(45,70,55),(220,200,60),(165,55,45),(45,105,90),(185,185,185)],
                    [(10,10,15),(35,35,50),(40,230,130),(180,35,35),(40,110,110),(200,200,200)]
                ]
            },
        }
        self.visuals = {
            'type_block': self.default_block_colors
        }

        def active_fs_algorithm(algth):
            self.game_data[algth] = not self.game_data[algth]
            self.log(f'{algth} {'Activado' if self.game_data[algth] else 'Desactivado'}')
            if self.game_data[algth]:
                method = self.dfs if algth == 'DFS' else self.bfs
                method()
            return algth

        self.controls = {
            pygame.K_r: partial(self.set_game_data,self.game_data),
            pygame.K_p: partial(active_fs_algorithm, 'DFS'),
            pygame.K_o: partial(active_fs_algorithm, 'BFS'),
            pygame.K_t: lambda: not self.player_data['trail_on'],
            pygame.K_ESCAPE: lambda: 'MENU'
        }

        btn_width, btn_height = 150, 45
        screenwidth, screenheight = self.screen_data['width'], self.screen_data['height']
        btn_y = (screenheight - btn_height) / 3
        btn_x = (screenwidth - btn_width) / 2
        self.btn_replay = Button(
            btn_x, btn_y,
            btn_width, btn_height,
            "Repetir", "blue", "blue",
            text_size=15
        )
        self.btn_back_home = Button(
            btn_x, btn_y + 1.5 * btn_height,
            btn_width, btn_height,
            "Volver al Menú", "blue", "blue",
            text_size=15
        )
        self.input_rect = pygame.Rect(100, 100, 250, 40)
        self.bot_data = {
            'active': False,
            'steps': 0,
            'pos': [1, 1],
            'q_table': {},
            'epsilon': 0.2,
            'alpha': 0.1,
            'gamma': 0.9,
            'celdas_muertas': set(),
            'visitas_celdas': {},
            'historial_episodio': [],
            'start_time': time.time(),
            'delay': True,
            'limite_visitas_celda': 8,
            'ultimo_movimiento_bot': 0,
            'intervalo_bot': 50
        }
        self.cargar_memoria()

    def set_game_data(self, data):
        self.log('Implementación de Datos')
        self.game_data['difficulty'] = data['difficulty']
        self.game_data['algorithm'] = data['algorithm']
        self.game_data['shortcuts'] = data['shortcuts']
        self.game_data['chance'] = data['chance']

        dimensions = self.difficulties[self.game_data['difficulty']]['screen_dimensions']
        self.screen_data['screen_cell_width_qua'] = np.random.randint(*dimensions[0])
        self.screen_data['screen_cell_height_qua'] = np.random.randint(*dimensions[1])

        screen_cell_w_qua = self.screen_data['screen_cell_width_qua']
        screen_cell_h_qua = self.screen_data['screen_cell_height_qua']
        screen_cell_w_qua = screen_cell_w_qua if screen_cell_w_qua%2 else screen_cell_w_qua+1
        screen_cell_h_qua = screen_cell_h_qua if screen_cell_h_qua%2 else screen_cell_h_qua+1
        self.screen_data['width'] = screen_cell_w_qua * self.screen_data['cell_width']
        self.screen_data['height'] = screen_cell_h_qua * self.screen_data['cell_height']
        self.screen_data['screen_cell_width_qua'] = screen_cell_w_qua
        self.screen_data['screen_cell_height_qua'] = screen_cell_h_qua
        self.visuals['type_block'] = random.choice(self.difficulties[self.game_data['difficulty']]['type_block'])
        self.game_data['solid_maze'] = [
            [1 for _ in range(self.screen_data['screen_cell_width_qua'])]
            for _ in range(self.screen_data['screen_cell_height_qua'])
        ]
    def when_achieving(self):
        self.log('Laberinto Completado')
        btn_width, btn_height = 150, 45
        screenwidth, screenheight = self.screen_data['width'], self.screen_data['height']

        btn_y = (screenheight - btn_height) / 3
        btn_x = (screenwidth - btn_width) / 2

        self.btn_replay.change_position(btn_x, btn_y)
        self.btn_replay.draw(self.screen)

        self.btn_back_home.change_position(btn_x, btn_y+1.5*btn_height)
        self.btn_back_home.draw(self.screen)
    def trail(self, x, y, block):
        pygame.draw.circle(
            self.screen,
            self.visuals['type_block'][block],
            (x, y),
            self.screen_data['cell_width'] / 2
        )
    def draw_maze(self, refresh=False):
        self.log('Renderización del Laberinto')

        cell_width = self.screen_data['cell_width']
        cell_height = self.screen_data['cell_height']

        if refresh:
            algorithm = self.game_data['algorithm']

            if algorithm in self.maze_generators:
                self.maze_generators[algorithm]()

                if self.game_data['shortcuts']:
                    self.create_extra_shortcuts()

        binary_maze = self.game_data['binary_maze']

        for idxRow, row in enumerate(binary_maze):
            for block, n in enumerate(row):
                x_pos = block * cell_width
                y_pos = idxRow * cell_height

                pygame.draw.rect(
                    self.screen,
                    self.visuals['type_block'][n],
                    (x_pos, y_pos, cell_width, cell_height)
                )
    def generate_recursive_backtacker_maze(self):
        self.log('Creación con RECURSIVE BACKTRACKER')
        cell_width, cell_height = self.screen_data['cell_width'], self.screen_data['cell_height']
        rows, cols = self.screen_data['screen_cell_height_qua'], self.screen_data['screen_cell_width_qua']

        start_r, start_c = 1, 1

        # Establecer a la posición inicial
        self.player_data['pos'].x = 3 * cell_width / 2 if start_c % 2 != 0 else cell_width / 2
        self.player_data['pos'].y = 3 * cell_height / 2 if start_r % 2 != 0 else cell_height / 2

        # Creación del lienzo
        matrix = copy.deepcopy(self.game_data['solid_maze'])

        # Trabajador
        def dig(r, c):
            # Inicio
            matrix[r][c] = 0

            # Revolver orden de pasos
            directions = [(2, 0), (-2, 0), (0, 2), (0, -2)]
            random.shuffle(directions)

            for direction_y, direction_x in directions:
                # Dos pasos a alguna dirección
                new_row, new_col = r + direction_y, c + direction_x

                # Validar si:
                # Se sale de los márgenes
                # La celda en la que se cae al adelantar dos celdas a alguna dirección es una pared
                if (
                        0 <= new_row < rows and
                        0 <= new_col < cols and
                        matrix[new_row][new_col] == 1
                ):
                    # Se traza camino
                    matrix[r + (direction_y // 2)][c + (direction_x // 2)] = 0
                    # A la celda siguiente donde se trazó el camino se clona al trabajador original
                    dig(new_row, new_col)

        # Se establece al primer trabajador
        dig(start_r, start_c)

        # Se establece
        goal_y = rows - 2 if start_r % 2 and rows % 2 else rows - 1
        goal_x = cols - 2 if start_c % 2 and cols % 2 else cols - 1
        matrix[goal_y][goal_x] = 2
        self.player_data['start_pos'] = (start_r, start_c)
        self.player_data['final_pos'] = (goal_y, goal_x)
        self.game_data['binary_maze'] = np.array(matrix)
    def generate_prim_maze(self):
        self.log('Creación con PRIM')
        # Variables para simplificar
        cell_width, cell_height = self.screen_data['cell_width'], self.screen_data['cell_height']
        cols, rows = self.screen_data['screen_cell_width_qua'], self.screen_data['screen_cell_height_qua']

        walls = []
        matrix = copy.deepcopy(self.game_data['solid_maze'])

        # Puntos de inicio
        start_r, start_c = 1, 1
        matrix[start_r][start_c] = 0

        # player_start_x_position =

        # Reestablecer la posición del jugador
        self.player_data['pos'].x = 3*cell_width / 2 if start_c % 2 != 0 else cell_width / 2
        self.player_data['pos'].y = 3*cell_height / 2 if start_r % 2 != 0 else cell_height / 2

        def generate_walls(r, c):
            neighboors = [(2, 0, 1, 0), (-2, 0, -1, 0), (0, 2, 0, 1), (0, -2, 0, -1)]

            for dr, dc, pr, pc in neighboors:
                nr, nc = r + dr, c + dc
                m_r, m_c = r + pr, c + pc

                if 0 <= nr < rows and 0 <= nc < cols:
                    walls.append((m_r, m_c, nr, nc))
        generate_walls(start_r, start_c)

        while walls:
            indice = random.randint(0, len(walls) - 1)
            p_y, p_x, destination_y, destination_x = walls.pop(indice)

            if matrix[destination_y][destination_x] == 1:
                matrix[p_y][p_x] = 0
                matrix[destination_y][destination_x] = 0

                generate_walls(destination_y, destination_x)

        # Punto a alcanzar
        goal_y = rows - 2 if start_r % 2 and rows % 2 else rows - 1
        goal_x = cols - 2 if start_c % 2 and cols % 2 else cols - 1
        matrix[goal_y][goal_x] = 2
        self.player_data['start_pos'] = (start_r, start_c)
        self.player_data['final_pos'] = (goal_y, goal_x)
        self.game_data['binary_maze'] = np.array(matrix)
    def create_extra_shortcuts(self):
        self.log('Implementación de Atajos Extra')
        rows = self.screen_data['screen_cell_height_qua']
        cols = self.screen_data['screen_cell_width_qua']

        # Recorremos el interior del laberinto (evitando los bordes)
        for r in range(1, rows - 1):
            for c in range(1, cols - 1):
                # Si encontramos una pared (1)...
                if self.game_data['binary_maze'][r][c] == 1:
                    # Evaluamos si está entre dos pasillos (arriba/abajo o izquierda/derecha)
                    # Y decidimos romperla al azar según la probabilidad (ej. 5% de las paredes)
                    if random.random() < self.game_data['chance'] / 100:
                        self.game_data['binary_maze'][r][c] = 0
    def get_neighbors(self, pos):
        r, c = pos
        directions = [(-1, 0), (1, 0), (0, -1), (0, 1)]
        neighbors = []

        rows, cols = self.game_data['binary_maze'].shape

        for dr, dc in directions:
            nr, nc = r + dr, c + dc

            if 0 <= nr < rows and 0 <= nc < cols:
                if self.game_data['binary_maze'][nr, nc] != 1:
                    neighbors.append((nr, nc))

        return neighbors
    def bfs(self):
        self.log('Llamado al BFS')
        queue = deque([[(
            int(self.player_data['pos'].y//self.screen_data['cell_height']),
            int(self.player_data['pos'].x//self.screen_data['cell_width'])
        )]])
        visited = {(
            int(self.player_data['pos'].y//self.screen_data['cell_height']),
            int(self.player_data['pos'].x//self.screen_data['cell_width'])
        )}

        while queue:
            path = queue.popleft()
            current = path[-1]

            if current == self.player_data['final_pos']:
                self.log('Camino Encontrado')
                self.game_data['BFS'] = True
                self.game_data['BFS_path'] = path
                return 'BFS'

            for neighbor in self.get_neighbors(current):
                if neighbor not in visited:
                    visited.add(neighbor)
                    new_path = list(path)
                    new_path.append(neighbor)
                    queue.append(new_path)

        return 'BFS'
    def dfs(self):
        self.log('Llamado al DFS')
        stack = [[(
            int(self.player_data['pos'].y//self.screen_data['cell_height']),
            int(self.player_data['pos'].x//self.screen_data['cell_width'])
        )]]
        visited = {(
            int(self.player_data['pos'].y//self.screen_data['cell_height']),
            int(self.player_data['pos'].x//self.screen_data['cell_width'])
        )}

        while stack:
            path = stack.pop()
            current = path[-1]

            if current == self.player_data['final_pos']:
                self.log('Camino Encontrado')
                self.game_data['DFS'] = True
                self.game_data['DFS_path'] = path
                return 'DFS'

            for neighbor in self.get_neighbors(current):
                if neighbor not in visited:
                    visited.add(neighbor)
                    new_path = list(path)
                    new_path.append(neighbor)
                    stack.append(new_path)

        return 'DFS'
    def draw_path(self, path, block, size):
        if len(path) == 1:
            return

        for r, c in path:
            x = c * self.screen_data['cell_width'] + self.screen_data['cell_width'] / 2
            y = r * self.screen_data['cell_height']+ self.screen_data['cell_height'] / 2
            pygame.draw.circle(self.screen, self.visuals['type_block'][block], (x, y), size)
    def replay(self, create_new=False):
        self.current_state = 'JUGANDO'

        if create_new:
            self.bot_data['start_time'] = time.time()
            self.bot_data['steps'] = 0
            self.bot_data['visitas_celdas'] = {}
            self.player_data['positions'] = [self.player_data['start_pos']]
            self.bot_data['pos'] = self.player_data['start_pos']
            self.set_game_data(self.game_data)
            self.change_screen_dimensions()

        self.player_data['pos'] = pygame.math.Vector2(
            self.player_data['start_pos'][0]*self.screen_data['cell_width'] + self.screen_data['cell_width']/2,
            self.player_data['start_pos'][1]*self.screen_data['cell_height'] + self.screen_data['cell_height']/2
        )
        self.game_data['BFS_path'] = []
        self.game_data['DFS_path'] = []
        self.game_data['BFS'] = False
        self.game_data['DFS'] = False

        self.draw_maze(create_new)

    def normalizar_q_table(self, q_table):
        q_table_normalizada = {}

        for estado, valores in q_table.items():
            if isinstance(valores, list):
                q_table_normalizada[str(estado)] = {
                    i: float(valor)
                    for i, valor in enumerate(valores[:4])
                }

            elif isinstance(valores, dict):
                q_table_normalizada[str(estado)] = {
                    int(accion): float(valor)
                    for accion, valor in valores.items()
                    if str(accion) in ('0', '1', '2', '3')
                }

        return q_table_normalizada
    def obtener_estado_sensor(self):
        x, y = self.bot_data['pos']

        p_arriba = int(self.validate_wall(x, y - 1, False) == 1)
        p_abajo = int(self.validate_wall(x, y + 1, False) == 1)
        p_izq = int(self.validate_wall(x - 1, y, False) == 1)
        p_der = int(self.validate_wall(x + 1, y, False) == 1)

        meta_x, meta_y = 0, 0
        goal_pos = self.player_data.get('final_pos')

        if goal_pos:
            goal_y, goal_x = goal_pos

            meta_x = 1 if goal_x > x else (-1 if goal_x < x else 0)
            meta_y = 1 if goal_y > y else (-1 if goal_y < y else 0)

        return (
            p_arriba, p_abajo, p_izq, p_der,
            meta_x, meta_y
        )
    def bot_elegir_accion(self, estado_actual):
        estado_str = str(estado_actual)

        # Solo permitir movimientos que no choquen con paredes.
        acciones_validas = [
            accion
            for accion in range(4)
            if estado_actual[accion] != 1
        ]

        if not acciones_validas:
            return None

        tabla = self.bot_data['q_table']

        if estado_str not in tabla or not isinstance(tabla[estado_str], dict):
            tabla[estado_str] = {}

        q_estado = tabla[estado_str]
        epsilon = self.bot_data.get('epsilon', 0.2)

        # Exploración: probar una acción legal al azar.
        if random.random() < epsilon:
            return random.choice(acciones_validas)

        # Explotación: considerar tanto el aprendizaje como
        # las visitas recientes a la celda de destino.
        x, y = self.bot_data['pos']
        visitas = self.bot_data.setdefault('visitas_celdas', {})

        desplazamientos = {
            0: (0, -1),
            1: (0, 1),
            2: (-1, 0),
            3: (1, 0)
        }

        puntuaciones = {}

        for accion in acciones_validas:
            dx, dy = desplazamientos[accion]
            destino = f'{x + dx},{y + dy}'
            veces_visitada = visitas.get(destino, 0)

            # Penalizar revisitas sin borrar lo aprendido en la tabla Q.
            penalizacion = min(veces_visitada, 10) * 2.0

            puntuaciones[accion] = (
                    q_estado.get(accion, 0.0) - penalizacion
            )

        mejor_puntuacion = max(puntuaciones.values())

        mejores_acciones = [
            accion
            for accion in acciones_validas
            if puntuaciones[accion] == mejor_puntuacion
        ]

        # Evitar favorecer siempre la misma dirección en los empates.
        return random.choice(mejores_acciones)
    def bot_aprender(
        self, estado_actual, accion, recompensa,
        nuevo_estado, terminal=False
    ):
        estado_str = str(estado_actual)
        nuevo_estado_str = str(nuevo_estado)

        q_table = self.bot_data['q_table']

        if (
            estado_str not in q_table
            or not isinstance(q_table[estado_str], dict)
        ):
            q_table[estado_str] = {}

        if (
            nuevo_estado_str not in q_table
            or not isinstance(q_table[nuevo_estado_str], dict)
        ):
            q_table[nuevo_estado_str] = {}

        q_actual = q_table[estado_str].get(accion, 0.0)

        if terminal:
            max_q_siguiente = 0.0
        else:
            siguiente_acciones = q_table[nuevo_estado_str]
            max_q_siguiente = max(
                siguiente_acciones.values(),
                default=0.0
            )

        alpha = self.bot_data.get('alpha', 0.1)
        gamma = self.bot_data.get('gamma', 0.9)

        nuevo_q = q_actual + alpha * (
            recompensa + gamma * max_q_siguiente - q_actual
        )

        q_table[estado_str][accion] = nuevo_q
    def verificar_meta_adyacente(self):
        x, y = self.bot_data['pos']
        movimientos = [
            (0, -1, 0),  # 0: arriba
            (0, 1, 1),  # 1: abajo
            (-1, 0, 2),  # 2: izquierda
            (1, 0, 3)  # 3: derecha
        ]

        for dx, dy, accion_id in movimientos:
            nx, ny = x + dx, y + dy
            if 0 <= ny < len(self.game_data['binary_maze']) and 0 <= nx < len(self.game_data['binary_maze'][0]):
                if self.game_data['binary_maze'][ny, nx] == 2:  # 2 es la meta
                    return accion_id

        return None
    def guardar_historial_episodio(self, resultado, tiempo_total, score_final):
        ruta_archivo = 'bot_history.json'
        dificultad = self.obtener_dificultad_actual()

        datos_historial = {}

        if os.path.exists(ruta_archivo):
            try:
                with open(ruta_archivo, 'r', encoding='utf-8') as f:
                    contenido = json.load(f)

                if isinstance(contenido, dict):
                    datos_historial = contenido
                elif isinstance(contenido, list):
                    datos_historial = {'normal': contenido}

            except (json.JSONDecodeError, ValueError):
                datos_historial = {}

        if not isinstance(datos_historial.get(dificultad), list):
            datos_historial[dificultad] = []

        datos_historial[dificultad].append({
            'result': resultado,
            'steps': self.bot_data['steps'],
            'time_seconds': round(tiempo_total, 2),
            'final_score': round(score_final, 2),
            'grid_size': (
                f"{self.screen_data['screen_cell_width_qua']}x"
                f"{self.screen_data['screen_cell_height_qua']}"
            ),
            'timestamp': time.time()
        })

        with open(ruta_archivo, 'w', encoding='utf-8') as f:
            json.dump(datos_historial, f, indent=4)
    def actualizar_bot(self):
        if not self.bot_data['active']:
            return

        bot = self.bot_data

        bot.setdefault('celdas_muertas', set())
        bot.setdefault('visitas_celdas', {})
        bot.setdefault('historial_episodio', [])
        bot.setdefault('episode_score', 0.0)

        # Finalizar el episodio si se supera el límite de pasos.
        if bot['steps'] >= 1000:
            self.log("Episodio terminado por límite de pasos.")

            self.guardar_memoria()

            self.guardar_historial_episodio(
                resultado='fatiga',
                tiempo_total=time.time() - bot.get('start_time', time.time()),
                score_final=bot['episode_score']
            )

            bot['epsilon'] = max(
                0.1,
                bot.get('epsilon', 0.2) * 0.95
            )

            bot['pos'] = list(self.player_data['start_pos'])
            bot['steps'] = 0
            bot['visitas_celdas'] = {}
            bot['celdas_muertas'] = set()
            bot['historial_episodio'] = []
            bot['episode_score'] = 0.0
            bot['start_time'] = time.time()

            self.set_game_data(self.game_data)
            self.change_screen_dimensions()

            self.draw_maze(True)
            return

        bot['steps'] += 1

        estado_actual = self.obtener_estado_sensor()
        accion = self.bot_elegir_accion(estado_actual)

        if accion is None:
            self.log("El bot no tiene movimientos legales.")
            return

        x_actual, y_actual = bot['pos']
        nuevo_x, nuevo_y = x_actual, y_actual

        if accion == 0:
            nuevo_y -= 1
        elif accion == 1:
            nuevo_y += 1
        elif accion == 2:
            nuevo_x -= 1
        elif accion == 3:
            nuevo_x += 1

        tipo_bloque = self.validate_wall(nuevo_x, nuevo_y, False)
        pos_destino_str = f"{nuevo_x},{nuevo_y}"

        recompensa = 0.0
        terminal = False

        if tipo_bloque == 1:
            # Chocar con una pared.
            recompensa = -10.0
            nuevo_x, nuevo_y = x_actual, y_actual

        elif tipo_bloque == 2:
            # Victoria: estado terminal.
            recompensa = 100.0
            terminal = True

        elif pos_destino_str in bot['celdas_muertas']:
            # Penalizar volver a una celda identificada como problemática.
            recompensa = -100.0
            nuevo_x, nuevo_y = x_actual, y_actual

        else:
            p_arriba = self.validate_wall(nuevo_x, nuevo_y - 1, False) == 1
            p_abajo = self.validate_wall(nuevo_x, nuevo_y + 1, False) == 1
            p_izq = self.validate_wall(nuevo_x - 1, nuevo_y, False) == 1
            p_der = self.validate_wall(nuevo_x + 1, nuevo_y, False) == 1

            total_paredes = sum([
                p_arriba, p_abajo, p_izq, p_der
            ])

            if total_paredes == 4:
                recompensa = -100.0
                bot['celdas_muertas'].add(pos_destino_str)
                nuevo_x, nuevo_y = x_actual, y_actual

            else:
                # Contar las visitas anteriores antes de registrar la nueva.
                visitas_anteriores = bot['visitas_celdas'].get(
                    pos_destino_str, 0
                )

                bot['visitas_celdas'][pos_destino_str] = (
                        visitas_anteriores + 1
                )

                if visitas_anteriores == 0:
                    recompensa = -1.0
                elif visitas_anteriores < 3:
                    recompensa = -3.0
                else:
                    recompensa = -6.0

        bot['pos'] = [nuevo_x, nuevo_y]

        posicion_str = f"{nuevo_x},{nuevo_y}"

        visitas = bot['visitas_celdas'].get(posicion_str, 0) + 1
        bot['visitas_celdas'][posicion_str] = visitas

        nuevo_estado = (
            self.obtener_estado_sensor()
            if not terminal
            else str(('meta',))
        )

        bot['episode_score'] += recompensa

        bot['historial_episodio'].append(
            (str(estado_actual), accion) #type:ignore
        )

        self.bot_aprender(
            estado_actual,
            accion,
            recompensa,
            nuevo_estado,
            terminal=terminal
        )

        if terminal:
            tiempo_total = time.time() - bot.get(
                'start_time', time.time()
            )
            score_final = bot['episode_score']
            pasos = bot['steps']

            self.log(
                f"¡Laberinto completado! "
                f"Pasos: {pasos} | Score: {score_final:.1f}"
            )

            bot['epsilon'] = max(
                0.1,
                bot.get('epsilon', 0.2) * 0.95
            )

            self.guardar_memoria()
            self.guardar_historial_victoria(
                tiempo_total, score_final
            )

            bot['pos'] = list(self.player_data['start_pos'])
            bot['steps'] = 0
            bot['visitas_celdas'] = {}
            bot['celdas_muertas'] = set()
            bot['historial_episodio'] = []
            bot['episode_score'] = 0.0
            bot['start_time'] = time.time()

            self.set_game_data(self.game_data)
            self.change_screen_dimensions()

            self.draw_maze(True)
    def dibujar_bot(self, surface):
        if 'pos' not in self.bot_data:
            return

        x, y = self.bot_data['pos']
        cell_size = self.screen_data['cell_width']

        if 'last_drawn_pos' not in self.bot_data:
            self.bot_data['last_drawn_pos'] = [x, y]

        prev_x, prev_y = self.bot_data['last_drawn_pos']

        if [prev_x, prev_y] != [x, y]:
            px_prev = prev_x * cell_size
            py_prev = prev_y * cell_size
            pygame.draw.rect(surface, self.visuals['type_block'][0], (px_prev, py_prev, cell_size, cell_size))
            self.bot_data['last_drawn_pos'] = [x, y]

        px = x * cell_size
        py = y * cell_size
        color_bot = (0, 120, 255)
        centro_x = px + (cell_size // 2)
        centro_y = py + (cell_size // 2)
        radio = max(4, cell_size // 3)

        pygame.draw.circle(surface, color_bot, (centro_x, centro_y), radio)
    def guardar_memoria(self):
        ruta_archivo = 'bot_brain.json'
        dificultad = self.obtener_dificultad_actual()

        cerebro_global = {}

        if os.path.exists(ruta_archivo):
            try:
                with open(ruta_archivo, 'r', encoding='utf-8') as f:
                    contenido = json.load(f)
                    if isinstance(contenido, dict):
                        cerebro_global = contenido
            except (json.JSONDecodeError, ValueError):
                cerebro_global = {}

        nivel = cerebro_global.get(dificultad)

        if not isinstance(nivel, dict):
            nivel = {}

        q_existente = self.normalizar_q_table(
            nivel.get('q_table', {})
        )

        q_actual = self.normalizar_q_table(
            self.bot_data.get('q_table', {})
        )

        for estado, acciones in q_actual.items():
            if estado not in q_existente:
                q_existente[estado] = {}

            q_existente[estado].update(acciones)

        nivel['q_table'] = q_existente
        nivel['epsilon'] = self.bot_data.get('epsilon', 0.2)
        nivel['alpha'] = self.bot_data.get('alpha', 0.1)
        nivel['gamma'] = self.bot_data.get('gamma', 0.9)

        cerebro_global[dificultad] = nivel

        with open(ruta_archivo, 'w', encoding='utf-8') as f:
            json.dump(cerebro_global, f, indent=4)

        self.log(
            f"Cerebro guardado correctamente para el nivel: [{dificultad}]"
        )
    def cargar_memoria(self):
        ruta_archivo = 'bot_brain.json'
        dificultad = self.obtener_dificultad_actual()

        self.bot_data['q_table'] = {}

        if os.path.exists(ruta_archivo):
            try:
                with open(ruta_archivo, 'r') as f:
                    contenido = json.load(f)
                    if isinstance(contenido, dict):
                        if dificultad in contenido and isinstance(contenido[dificultad], dict):
                            q_table = contenido[dificultad].get('q_table', {})
                            self.bot_data['q_table'] = self.normalizar_q_table(q_table)

                            nivel = contenido[dificultad]
                            self.bot_data['epsilon'] = nivel.get('epsilon', 0.2)
                            self.bot_data['alpha'] = nivel.get('alpha', 0.1)
                            self.bot_data['gamma'] = nivel.get('gamma', 0.9)
                        elif 'q_table' in contenido:
                            self.bot_data['q_table'] = contenido['q_table']

                        self.log(f"Memoria cargada para el nivel: [{dificultad}]")
            except (json.JSONDecodeError, ValueError):
                pass
    def obtener_dificultad_actual(self) -> str:
        return str(
            self.game_data.get('difficulty') or
            self.game_data.get('dificultad') or
            getattr(self, 'current_difficulty', 'normal')
        ).lower()
    def guardar_historial_victoria(self, tiempo_total, score_final):
        ruta_archivo = 'bot_history.json'
        dificultad = self.obtener_dificultad_actual()

        datos_historial = {}
        if os.path.exists(ruta_archivo):
            try:
                with open(ruta_archivo, 'r') as f:
                    contenido = json.load(f)
                    if isinstance(contenido, dict):
                        datos_historial = contenido
                    elif isinstance(contenido, list):
                        datos_historial = {'normal': contenido}
            except (json.JSONDecodeError, ValueError):
                datos_historial = {}

        if dificultad not in datos_historial:
            datos_historial[dificultad] = []

        nuevo_resultado = {
            'steps': self.bot_data['steps'],
            'time_seconds': round(tiempo_total, 2),
            'final_score': round(score_final, 2),
            'grid_size': f"{self.screen_data.get('screen_cell_width_qua', 0)}x{self.screen_data.get('screen_cell_height_qua', 0)}",
            'timestamp': time.time()
        }
        datos_historial[dificultad].append(nuevo_resultado)

        with open(ruta_archivo, 'w') as f:
            json.dump(datos_historial, f, indent=4)

        self.log(
            f"Historial guardado en [{dificultad}] -> Pasos: {nuevo_resultado['steps']}, Tiempo: {nuevo_resultado['time_seconds']}s, Score: {nuevo_resultado['final_score']}")

    def validate_wall(self, x, y, cell=True):
        maze = self.game_data['binary_maze']

        if cell:
            cell_width = self.screen_data['cell_width']
            cell_height = self.screen_data['cell_height']

            x = int((x - cell_width / 2) / cell_width)
            y = int((y - cell_height / 2) / cell_height)

        if not (0 <= y < maze.shape[0] and 0 <= x < maze.shape[1]):
            return 1

        return int(maze[y, x])
    def validate_movement(self, event):
        # Si está entre las teclas que activan el movimiento y el laberinto no está completado
        if event.key in self.movements.keys() and self.current_state != 'COMPLETADO':
            # Toma de la posición que el jugador hará
            step = pygame.math.Vector2(self.movements[event.key]) * self.screen_data['cell_width']
            new_pos = self.player_data['pos'] + step

            # Si estrá dentro de los límites del mapa
            if (0 <= new_pos.x <= self.screen_data['width'] - self.screen_data['cell_width'] / 2 and
                0 <= new_pos.y <= self.screen_data['height'] - self.screen_data['cell_height'] / 2):

                # Validación de Muro
                is_wall = self.validate_wall(new_pos.x, new_pos.y)

                # Si es la Meta
                if is_wall == 2:
                    self.when_achieving()
                    self.current_state = 'COMPLETADO'

                # Si no es Muro
                elif is_wall != 1:
                    # Si el rastro está activo
                    if self.player_data['trail_on']:
                        # Pinta el rastro del jugador
                        self.trail(self.player_data['pos'].x, self.player_data['pos'].y, 3)
                    else:
                        # Lo pinta de un color discreto
                        self.trail(self.player_data['pos'].x, self.player_data['pos'].y, 0)

                    # Se actualizan los datos del jugador
                    self.player_data['steps'] += 1
                    self.player_data['pos'] = new_pos
                    self.player_data['positions'].append((
                        int(self.player_data['pos'].y / self.screen_data['cell_height']),
                        int(self.player_data['pos'].x / self.screen_data['cell_width'])
                    ))
    def validate_fs_activation(self):
        cell_width = self.screen_data['cell_width']
        bfs_path = self.game_data['BFS_path'][:-1]
        dfs_path = self.game_data['DFS_path'][:-1]

        if self.player_data['trail_on']:
            self.draw_path(self.player_data['positions'], 3, cell_width / 2)

        if self.game_data['BFS']:
            self.draw_path(bfs_path, 5, cell_width / 3)
        elif self.game_data['DFS']:
            self.draw_path(bfs_path, 4, cell_width / 6)
        else:
            self.draw_path(bfs_path, 0, cell_width / 3)
            if self.player_data['trail_on']:
                self.draw_path(self.player_data['positions'], 3, cell_width / 2)

        if self.game_data['DFS']:
            if not self.game_data['BFS']:
                self.draw_path(bfs_path, 0, cell_width / 3)
                if self.player_data['trail_on']:
                    self.draw_path(self.player_data['positions'], 3, cell_width / 2)
            self.draw_path(dfs_path, 4, cell_width / 6)
        elif self.game_data['BFS']:
            self.draw_path(dfs_path, 0, cell_width / 6)
            if self.player_data['trail_on']:
                self.draw_path(self.player_data['positions'], 3, cell_width / 2)
            self.draw_path(bfs_path, 5, cell_width / 3)
        else:
            self.draw_path(dfs_path, 0, cell_width / 6)
            if self.player_data['trail_on']:
                self.draw_path(self.player_data['positions'], 3, cell_width / 2)
    def validate_control(self, event):
        if event.key in self.controls.keys():
            result = self.controls[event.key]()

            if event.key == pygame.K_r:
                self.replay(True)

            elif event.key in [pygame.K_o, pygame.K_p]:
                self.validate_fs_activation()
                if self.player_data['trail_on']:
                    self.draw_path(self.player_data['positions'], 3, self.screen_data['cell_width'] / 2)

            elif event.key == pygame.K_t:
                self.player_data['trail_on'] = result
                self.draw_path(self.player_data['positions'], 3 if result else 0, self.screen_data['cell_width'] / 2)
            else:
                self.current_state = result
    def validate_keydown(self, event):
        # Si una tecla fue presionada
        if event.type == pygame.KEYDOWN:
            # Validación de los movimientos
            self.validate_movement(event)
            # Validación de los controles
            self.validate_control(event)

            if event.key == pygame.K_b:
                self.bot_data['active'] = not self.bot_data.get('active', False)
                self.log(f'Bot {'Inicializado' if self.bot_data['active'] else 'Desactivado'}')
    def validate_pressed_btn(self, event):
        # Si el botón replay fue presionado
        if self.btn_replay.is_pressed(event):
            self.replay()

        # Si el botón de volver a casa fue presionado
        elif self.btn_back_home.is_pressed(event):
            self.current_state = 'MENU'
    def validate_event(self, event):
        # Validación de Tecla Presionada
        self.validate_keydown(event)
        # Validación de Botón Presionado
        self.validate_pressed_btn(event)
    def run(self):
        self.player_data['positions'] = [self.player_data['start_pos']]
        self.change_screen_dimensions()

        self.player_data['pos'] += pygame.math.Vector2(
            self.screen_data['cell_width'] / 2,
            self.screen_data['cell_height'] / 2
        )

        self.bot_data['start_time'] = time.time()
        self.bot_data['steps'] = 0
        self.bot_data['visitas_celdas'] = {}

        pygame.key.set_repeat(200, 50)
        self.draw_maze(True)

        while True:
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    return 'SALIENDO'

                if self.current_state == 'MENU':
                    self.current_state = 'JUGANDO'
                    return 'MENU'

                self.validate_event(event)

            fps = int(self.game_data['clock'].get_fps())
            steps = len(self.player_data['positions'])
            cpu = psutil.cpu_percent()
            ram = psutil.virtual_memory().percent

            titulo = (
                f"Laberinto | FPS: {fps} | CPU: {cpu}% | "
                f"RAM: {ram}% | Pasos: {steps}"
            )

            pygame.display.set_caption(titulo)

            pygame.draw.circle(
                self.screen,
                "red",
                self.player_data['pos'],
                self.screen_data['cell_width'] / 2
            )

            if self.bot_data.get('active', False) and not self.bot_data['delay']:
                for _ in range(15):
                    self.actualizar_bot()

            else:
                ahora = pygame.time.get_ticks()
                if ahora - self.bot_data['ultimo_movimiento_bot'] >= self.bot_data['intervalo_bot']:
                    self.actualizar_bot()
                    self.bot_data['ultimo_movimiento_bot'] = ahora
            self.dibujar_bot(self.screen)

            pygame.display.flip()
            self.game_data['clock'].tick(60)

    pass

def validate_num(n):
    try:
        n = int(n)
        return n
    except ValueError:
        return 5

class MenuScreen(Screen):
    def __init__(self, width, height, cell_width, cell_height,  cell_width_qua, cell_height_qua, state, screen_pos='center'):
        super().__init__(width, height, cell_width, cell_height,  cell_width_qua, cell_height_qua, state, screen_pos)
        self.screen_data['width'] = 800
        self.screen_data['height'] = 600
        self.change_screen_dimensions()
        self.difficulty = 'Normal'
        self.shortcuts = False
        self.algorithm = 'Prim'
        self.input_text = ''

        self.current_view = 'MAIN'  # Vistas: 'MAIN', 'PRACTICAL', 'THEORY'

        # Colores
        self.BG_COLOR = (18, 18, 24)
        self.TEXT_MAIN = (245, 245, 247)
        self.CONTAINER_BG = (28, 28, 38)
        self.TEXT_MUTED = (160, 160, 175)

        self.BTN_PRIMARY = (0, 122, 255)
        self.BTN_PRIMARY_HOVER = (50, 150, 255)
        self.BTN_SECONDARY = (45, 45, 60)
        self.BTN_SECONDARY_HOVER = (65, 65, 85)
        self.BTN_DANGER_HOVER = (220, 70, 70)

        # Botones
        btn_w, btn_h = 280, 50
        btn_x = (800 - btn_w) // 2

        self.play_btn = Button(
            btn_x,
            210,
            btn_w,
            btn_h,
            'CONTINUAR',
            self.BTN_PRIMARY,
            self.BTN_PRIMARY_HOVER,
            text_font="Arial",
            text_size=18
        )
        self.practical_btn = Button(
            btn_x,
            280,
            btn_w,
            btn_h,
            'GUÍA PRÁCTICA',
            self.BTN_SECONDARY,
            self.BTN_SECONDARY_HOVER,
            text_font="Arial",
            text_size=18
        )
        self.theory_btn = Button(
            btn_x,
            350,
            btn_w,
            btn_h,
            'GUÍA TEÓRICA',
            self.BTN_SECONDARY,
            self.BTN_SECONDARY_HOVER,
            text_font="Arial",
            text_size=18
        )
        self.exit_btn = Button(
            btn_x,
            440,
            btn_w,
            btn_h,
            'SALIR',
            self.BTN_SECONDARY,
            self.BTN_DANGER_HOVER,
            text_font="Arial",
            text_size=18
        )

        self.back_btn = Button(
            btn_x,
            515,
            btn_w,
            40,
            '← Volver al Menú',
            self.BTN_SECONDARY,
            self.BTN_SECONDARY_HOVER,
            text_font="Arial",
            text_size=18
        )

        btn_diff_w = 140
        btn_diff_y = 140
        self.easy_color = (50, 105, 75)
        self.normal_color = (30, 23, 14)
        self.hard_color = (220, 70, 70)
        self.set_easy_diff_btn = Button(
            (800 - 1.5*btn_diff_w) / 4,
            btn_diff_y,
            btn_diff_w,
            btn_h,
            "EASY",
            self.BTN_SECONDARY,
            self.easy_color,
            lambda: self.difficulty == 'Easy',
            "Arial",
            18
        )
        self.set_normal_diff_btn = Button(
            (800 - btn_diff_w) / 2,
            btn_diff_y,
            btn_diff_w,
            btn_h,
            "NORMAL",
            self.BTN_SECONDARY,
            (158, 138, 84),
            lambda: self.difficulty == 'Normal',
            "Arial",
            18
        )
        self.set_hard_diff_btn = Button(
            (1200 - btn_diff_w) / 2,
            btn_diff_y,
            btn_diff_w,
            btn_h,
            "HARD",
            self.BTN_SECONDARY,
            (166, 91, 91),
            lambda: self.difficulty == 'Hard',
            "Arial",
            18
        )
        self.set_shortcuts_btn = Button(
            (800 - 140) / 2,
            btn_diff_y+70,
            140,
            30,
            'AGREGAR ATAJOS',
            self.BTN_SECONDARY,
            (85, 110, 150),
            lambda: self.shortcuts,
            "Arial",
            14
        )
        self.start_btn = Button(
            (800 - btn_w) / 2,
            440,
            btn_w,
            btn_h,
            'EMPEZAR',
            self.BTN_SECONDARY,
            (68, 98, 85),
            text_font="Arial",
            text_size=18
        )
        self.prim_btn = Button(
            375 - 150,
            315,
            150,
            40,
            'PRIM',
            self.BTN_SECONDARY,
            (91, 104, 138),
            lambda: self.algorithm == 'Prim',
            "Arial",
            18
        )
        self.backtracker_btn = Button(
            425,
            315,
            150,
            40,
            'BACKTRACKER',
            self.BTN_SECONDARY,
            (122, 98, 82),
            lambda: self.algorithm == 'Backtracker',
            "Arial",
            18
        )

        # --- TEXTOS DE LAS GUÍAS ---
        self.practical_text = [
            'GUÍA PRÁCTICA & CONTROLES',
            '• Movimiento: Usa las teclas de Flechas o WASD.',
            '• Generar Laberinto: Presiona [R] en partida para crear',
            '  un mapa completamente nuevo al instante.',
            '• Objetivo: Encuentra la celda de salida (Color Verde).',
            '• Menú: Presiona [ESC] en cualquier momento para regresar.',
        ]
        # Guía teórica enriquecida con la metáfora celular
        self.theory_text = [
            'BIOLOGÍA DE LOS ALGORITMOS DE LABERINTOS',
            '• Recursive Backtracker (El Explorador Voraz):',
            '  Una célula única devora el citoplasma sólido de 2 en 2 pasos.',
            '  Si choca contra un callejón sin salida, retrocede sobre su propio',
            '  rastro (backtrack) buscando nuevas rutas voraces, creando',
            '  pasillos largos, sinuosos y serpenteantes.',
            '• Algoritmo de Prim (La Colonia Creciente):',
            '  Una red celular marca todas sus paredes vecinas como fronteras.',
            '  Al azar, devora una pared vecina para conectar dos zonas y',
            '  expande el territorio, generando una estructura orgánica',
            '  y ramificada de múltiples frentes simultáneos.',
        ]
    def get_game_data(self):
        return {
            'shortcuts': self.shortcuts,
            'algorithm': self.algorithm,
            'difficulty': self.difficulty,
            'chance': validate_num(self.input_text)
        }
    def run(self):
        self.change_screen_dimensions()
        pygame.display.set_caption('Laberinto Modular - Menú Principal')
        clock = pygame.time.Clock()

        font_title = pygame.font.SysFont('Segoe UI', 36, bold=True)
        font_subtitle = pygame.font.SysFont('Segoe UI', 16, bold=True)
        font_body = pygame.font.SysFont('Segoe UI', 15)

        while True:
            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    return 'SALIENDO'

                if self.current_view == 'MAIN':
                    if self.play_btn.is_pressed(event):
                        self.current_view = 'DIFFICULTY'
                    if self.practical_btn.is_pressed(event):
                        self.current_view = 'PRACTICAL'
                    if self.theory_btn.is_pressed(event):
                        self.current_view = 'THEORY'
                    if self.exit_btn.is_pressed(event):
                        return 'SALIENDO'

                elif self.current_view in ['PRACTICAL', 'THEORY']:
                    if self.back_btn.is_pressed(event):
                        self.current_view = 'MAIN'

                elif self.current_view == 'DIFFICULTY':
                    if self.set_easy_diff_btn.is_pressed(event):
                        self.difficulty = 'Easy'
                    if self.set_normal_diff_btn.is_pressed(event):
                        self.difficulty = 'Normal'
                    if self.set_hard_diff_btn.is_pressed(event):
                        self.difficulty = 'Hard'
                    if self.set_shortcuts_btn.is_pressed(event):
                        self.shortcuts = not self.shortcuts
                    if self.prim_btn.is_pressed(event):
                        self.algorithm = 'Prim'
                    if self.backtracker_btn.is_pressed(event):
                        self.algorithm = 'Backtracker'
                    if self.back_btn.is_pressed(event):
                        self.current_view = 'MAIN'
                    if self.start_btn.is_pressed(event):
                        if self.algorithm in ['Prim', 'Backtracker'] and self.difficulty in ['Easy', 'Normal', 'Hard']:
                            return 'JUGANDO'

                    if event.type == pygame.KEYDOWN:
                        if self.shortcuts:
                            if event.key == pygame.K_BACKSPACE and len(self.input_text) > 0:
                                self.input_text = self.input_text[:-1]
                            elif 0 <= len(self.input_text) < 2:
                                self.input_text += event.unicode

                    if event.type == pygame.K_ESCAPE:
                        self.current_view = 'MAIN'
                        self.difficulty = 'None'

            # --- RENDERIZADO VISUAL ---
            self.screen.fill(self.BG_COLOR)

            if self.current_view == 'MAIN':
                title_surf = font_title.render(
                    'LABERINTO MODULAR', True, self.TEXT_MAIN
                )
                sub_surf = font_body.render(
                    'Generación dinámica y gestión de estados', True, self.TEXT_MUTED
                )

                self.screen.blit(
                    title_surf, (self.screen.get_width() // 2 - title_surf.get_width() // 2, 80)
                )
                self.screen.blit(
                    sub_surf, (self.screen.get_width() // 2 - sub_surf.get_width() // 2, 130)
                )

                self.play_btn.draw(self.screen)
                self.practical_btn.draw(self.screen)
                self.theory_btn.draw(self.screen)
                self.exit_btn.draw(self.screen)

            elif self.current_view in ['PRACTICAL', 'THEORY']:
                # Tarjeta contenedor ajustada para que el texto respire bien
                card_rect = pygame.Rect(70, 50, 660, 450)
                pygame.draw.rect(
                    self.screen, self.CONTAINER_BG, card_rect, border_radius=12
                )

                text_source = (
                    self.practical_text
                    if self.current_view == 'PRACTICAL'
                    else self.theory_text
                )
                y_offset = 75

                for i, line in enumerate(text_source):
                    if i == 0:
                        # Escalamos un poco el título en la tarjeta para que no sea gigante
                        line_surf = pygame.font.SysFont('Segoe UI', 20, bold=True).render(
                            line, True, (0, 180, 255)
                        )
                    elif '• Recursive' in line or '• Algoritmo' in line:
                        # Subtítulos de cada algoritmo
                        line_surf = font_subtitle.render(line, True, (255, 200, 80))
                        y_offset += 10  # Espacio extra antes de cada algoritmo
                    else:
                        line_surf = font_body.render(line, True, self.TEXT_MAIN)

                    self.screen.blit(line_surf, (100, y_offset))
                    y_offset += 27

                self.back_btn.draw(self.screen)

            elif self.current_view == 'DIFFICULTY':
                line_surf = pygame.font.SysFont('Segoe UI', 20, bold=True).render(
                    "MODO DE DIFICULTAD", True, (0, 180, 255)
                )
                text_rect = line_surf.get_rect()
                text_rect.center = (self.screen_data['width'] // 2, 110)
                self.screen.blit(line_surf, text_rect)

                line_surf = pygame.font.SysFont('Segoe UI', 20, bold=True).render(
                    "ALGORITMO DE GENERACIÓN", True, (0, 180, 255)
                )
                text_rect = line_surf.get_rect()
                text_rect.center = (self.screen_data['width'] // 2, 280)
                self.screen.blit(line_surf, text_rect)

                self.back_btn.draw(self.screen)
                self.set_easy_diff_btn.draw(self.screen)
                self.set_normal_diff_btn.draw(self.screen)
                self.set_hard_diff_btn.draw(self.screen)
                self.set_shortcuts_btn.draw(self.screen)
                self.backtracker_btn.draw(self.screen)
                self.prim_btn.draw(self.screen)
                self.start_btn.draw(self.screen)

                if self.shortcuts:
                    texto_renderizado = pygame.font.SysFont("Arial", 15).render(
                        "Probabilidad de: " + self.input_text + "%", True, (200, 200, 200)
                    )
                    self.screen.blit(texto_renderizado, (self.screen_data['width']/2 -10, 215))
                    self.set_shortcuts_btn.change_position(self.screen_data['width']/2 - 160, 210)
                else:
                    self.set_shortcuts_btn.change_position((self.screen_data['width'] - 140)/2, 210)

            elif self.current_view == 'JUGANDO':
                return 'JUGANDO'

            pygame.display.flip()
            clock.tick(60)
    pass

class GameScreenManager(LoggerMixin):
    def __init__(self, menu, maze):
        pygame.font.init()
        self.screen = None
        self.current_state = 'MENU'
        self.maze_screen = maze(
            '', '',
            20, 20,
            61, 35,
            'JUGANDO'
        )
        self.menu_screen = menu(
            600, 400,
            0, 0,
            0, 0,
            'MENU'
        )
    def manage_state(self):
        data = self.menu_screen.get_game_data()
        if self.current_state == 'MENU':
            new_state = self.menu_screen.run()
            self.current_state = new_state
        elif self.current_state == 'JUGANDO':
            self.maze_screen.set_game_data(data)
            new_state = self.maze_screen.run()
            self.current_state = new_state
        elif self.current_state == 'SALIENDO':
            return
        self.manage_state()
    def execute(self):
        self.log('Inicialización de Juego')
        pygame.init()

        self.manage_state()

        self.log('Finalización del Juego')
        pygame.quit()
    pass

game = GameScreenManager(MenuScreen, MazeScreen)
game.execute()