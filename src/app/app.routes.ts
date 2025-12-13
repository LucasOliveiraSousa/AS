import { Routes } from '@angular/router';
import { ListaFrutas } from './lista-frutas/lista-frutas';
import { CadastrarFruta } from './cadastrar-fruta/cadastrar-fruta';
import path from 'path';
import { Component } from '@angular/core';

export const routes: Routes = [
{path: '', redirectTo: 'frutas', pathMatch: 'full'},
{path: 'frutas', component: ListaFrutas},
{path:'cadastrar', component: CadastrarFruta},
];

