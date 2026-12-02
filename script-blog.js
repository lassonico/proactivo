(function() {
      'use strict';

      /* ─── Filtro de categorías ─── */
      var blogTabs = document.querySelectorAll('.blog-tab');
      var blogCards = document.querySelectorAll('.blog-card');

      blogTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
          blogTabs.forEach(function(t) { t.classList.remove('active'); });
          tab.classList.add('active');

          var cat = tab.dataset.cat;
          blogCards.forEach(function(card) {
            if (cat === 'all' || card.dataset.cat === cat) {
              card.classList.remove('hidden');
            } else {
              card.classList.add('hidden');
            }
          });
        });
      });

      /* ─── Tabs de herramientas ─── */
      var toolTabs = document.querySelectorAll('.tool-tab');
      var toolPanels = document.querySelectorAll('.tool-panel');

      toolTabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
          toolTabs.forEach(function(t) { t.classList.remove('active'); });
          tab.classList.add('active');

          var tool = tab.dataset.tool;
          toolPanels.forEach(function(p) { p.classList.remove('active'); });
          document.getElementById('panel-' + tool).classList.add('active');
        });
      });

      /* ─── Calculadora de cuota ─── */
      window.calcularCuota = function() {
        var P = parseFloat(document.getElementById('valorSolicitado').value) || 0;
        var n = parseInt(document.getElementById('plazoMeses').value) || 0;
        var ea = parseFloat(document.getElementById('tasaEA').value) || 0;

        if (P <= 0 || n <= 0 || ea <= 0) {
          alert('Por favor completa todos los campos con valores válidos.');
          return;
        }

        // Convertir EA a mensual
        var i = Math.pow(1 + ea / 100, 1 / 12) - 1;
        var cuota = P * (i * Math.pow(1 + i, n)) / (Math.pow(1 + i, n) - 1);
        var total = cuota * n;
        var intereses = total - P;

        document.getElementById('valorCuota').textContent = '$' + cuota.toLocaleString('es-CO', { maximumFractionDigits: 0 });
        document.getElementById('infoCuota').textContent = 'Total a pagar: $' + total.toLocaleString('es-CO', { maximumFractionDigits: 0 }) + ' | Intereses: $' + intereses.toLocaleString('es-CO', { maximumFractionDigits: 0 });
        document.getElementById('resultCuota').classList.remove('hidden');
      };

      /* ─── Calculadora de capacidad ─── */
      window.calcularCapacidad = function() {
        var ingresos = parseFloat(document.getElementById('ingresosMes').value) || 0;
        var gastos = parseFloat(document.getElementById('gastosFijos').value) || 0;
        var otros = parseFloat(document.getElementById('otrosGastos').value) || 0;

        if (ingresos <= 0) {
          alert('Por favor ingresa tus ingresos mensuales.');
          return;
        }

        var capacidad = ingresos - gastos - otros;
        var porcentaje = ingresos > 0 ? ((capacidad / ingresos) * 100) : 0;

        document.getElementById('valorCapacidad').textContent = '$' + capacidad.toLocaleString('es-CO', { maximumFractionDigits: 0 });
        document.getElementById('infoCapacidad').textContent = 'Representa el ' + porcentaje.toFixed(1) + '% de tus ingresos. ' + (capacidad > 0 ? 'Tienes margen para asumir nuevos compromisos.' : 'Revisa tus gastos para liberar capacidad.');
        document.getElementById('resultCapacidad').classList.remove('hidden');
      };

      /* ─── Simulador de presupuesto ─── */
      function formatMoney(val) {
        return '$' + val.toLocaleString('es-CO', { maximumFractionDigits: 0 });
      }

      window.updateBudget = function() {
        var rows = document.querySelectorAll('#budgetBody tr');
        var totalInc = 0, totalExp = 0;

        rows.forEach(function(row) {
          var inc = parseFloat(row.querySelector('.budget-income').value) || 0;
          var exp = parseFloat(row.querySelector('.budget-expense').value) || 0;
          var bal = inc - exp;
          totalInc += inc;
          totalExp += exp;

          var balCell = row.querySelector('.budget-row-balance');
          balCell.textContent = formatMoney(bal);
          balCell.className = 'budget-row-balance ' + (bal >= 0 ? 'budget-positive' : 'budget-negative');
        });

        document.getElementById('totalIncome').textContent = formatMoney(totalInc);
        document.getElementById('totalExpense').textContent = formatMoney(totalExp);
        var totalBal = totalInc - totalExp;
        var balCell = document.getElementById('totalBalance');
        balCell.textContent = formatMoney(totalBal);
        balCell.className = 'budget-total ' + (totalBal >= 0 ? 'budget-positive' : 'budget-negative');
      };

      window.addBudgetRow = function() {
        var tbody = document.getElementById('budgetBody');
        var tr = document.createElement('tr');
        tr.innerHTML = '<td><input type="text" value="Nuevo concepto" class="budget-concept"></td>' +
          '<td><input type="number" class="budget-income" value="0" onchange="updateBudget()"></td>' +
          '<td><input type="number" class="budget-expense" value="0" onchange="updateBudget()"></td>' +
          '<td class="budget-row-balance budget-positive">$0</td>';
        tbody.appendChild(tr);
      };

      // Inicializar
      updateBudget();
    })();