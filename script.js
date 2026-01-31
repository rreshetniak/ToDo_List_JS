class Todo {
  selectors = {
    root: '[data-js-todo]',
    content: '[data-js-todo-content]',
    newTaskForm: '[data-js-todo-new-task-form]',
    newTaskInput: '[data-js-todo-new-task-input]',
    searchTaskForm: '[data-js-todo-search-task-form]',
    searchTaskInput: '[data-js-todo-search-task-input]',
    totalTasks: '[data-js-todo-total-tasks]',
    //completedTasks: '[data-js-todo-completed-tasks]',
    filterSelect: '[data-js-todo-filter]',
    list: '[data-js-todo-list]',
    item: '[data-js-todo-item]',
    itemCheckbox: '[data-js-todo-item-checkbox]',
    itemLabel: '[data-js-todo-item-label]',
    itemDeleteButton: '[data-js-todo-item-delete-button]',
    emptyMessage: '[data-js-todo-empty-message]',
    filteredTasks: '[data-js-todo-filtered-tasks]',
    shownWrapper: '[data-js-todo-shown-wrapper]',
  }

  localStorageKey = 'todo-items'

  constructor () {
    this.rootElement = document.querySelector(this.selectors.root);
    this.contentElement = this.rootElement.querySelector(this.selectors.content);
    this.newTaskFormElement = this.rootElement.querySelector(this.selectors.newTaskForm);
    this.newTaskInputElement = this.rootElement.querySelector(this.selectors.newTaskInput);
    this.searchTaskFormElement = this.rootElement.querySelector(this.selectors.searchTaskForm);
    this.searchTaskInputElement = this.rootElement.querySelector(this.selectors.searchTaskInput);
    this.totalTasksElement = this.rootElement.querySelector(this.selectors.totalTasks);
    //this.completedTasksElement = this.rootElement.querySelector(this.selectors.completedTasks);
    this.filterSelectElement = this.rootElement.querySelector(this.selectors.filterSelect);
    this.listElement = this.rootElement.querySelector(this.selectors.list);
    this.emptyMessageElement = this.rootElement.querySelector(this.selectors.emptyMessage);
    this.filteredTasksElement = this.rootElement.querySelector(this.selectors.filteredTasks);
    this.shownWrapperElement = this.rootElement.querySelector(this.selectors.shownWrapper);
    this.state = {
      items: this.getItemsFromLocalStorage(),
      filteredItems: null,
      searchQuery: '',
      statusFilter: 'all'
    }
    this.render();
    this.bindEvents();
  }

  getItemsFromLocalStorage () {
    const rawData = localStorage.getItem(this.localStorageKey)
    if (!rawData) {
      return [];
    }

    try {
      const parsedData = JSON.parse(rawData);

      return Array.isArray(parsedData) ? parsedData : [];  
    } catch {
      console.error('Todo items parse error');
      return [];
    } 
  }
  saveItemsToLocalStarage () {
    localStorage.setItem(
      this.localStorageKey,
      JSON.stringify(this.state.items)
    )
  }
  render () {
    this.totalTasksElement.textContent = this.state.items.length; // общее количество
    //this.filteredTasksElement.textContent = this.state.items.filter((itm) => itm.isChecked).length; // количество невыполненных
    //this.openedTasksElement.textContent = this.state.items.filter((itm) => !itm.isChecked).length; // количество выполненных
    const visibleItems = this.getVisibleItems(); //функция, которая применяет быстрые фильтры
    const visibleCount = visibleItems.length;
    if (this.state.statusFilter === 'all' || this.state.items.length === 0) {
      this.shownWrapperElement.hidden = true;
    } else {
      this.shownWrapperElement.hidden = false;
    }
    //const items = this.state.filteredItems ?? this.state.items;
    //this.listElement.innerHTML = items.map(({id, title, isChecked}) => `
    this.listElement.innerHTML = visibleItems.map(({id, title, isChecked}) => `
      <li class="todo__item todo-item" data-js-todo-item>
        <input 
          type="checkbox" 
          class="todo-item__checkbox"
          id="${id}" 
          ${isChecked ? 'checked' : ''}
          data-js-todo-item-checkbox>
        <label 
          class="todo-item__label"
          for="${id}" 
          data-js-todo-item-label
          >
            ${title}
        </label>
        <button 
          class="todo-item__delete-button"
          data-js-todo-item-delete-button
          type="button"
          aria-label="delete"
          title="delete"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M14.2021 9.98548H12.8716V15.5073H14.2021V9.98548Z" fill="#808080"/>
              <path d="M11.4624 9.98548H10.1318V15.5073H11.4624V9.98548Z" fill="#808080"/>
              <path d="M18.478 7.16712C18.4754 7.03061 18.4295 6.89846 18.3469 6.78975C18.2642 6.68104 18.1492 6.6014 18.0184 6.56232C17.9596 6.53782 17.8974 6.52252 17.8339 6.51696H14.2868C14.1525 6.07791 13.8808 5.69355 13.5117 5.42047C13.1426 5.14739 12.6956 5 12.2365 5C11.7774 5 11.3304 5.14739 10.9613 5.42047C10.5922 5.69355 10.3205 6.07791 10.1862 6.51696H6.63911C6.58068 6.51814 6.52269 6.52729 6.46674 6.54418H6.45162C6.31318 6.58701 6.19334 6.67547 6.11163 6.79515C6.02992 6.91483 5.99117 7.05866 6.00169 7.20319C6.01222 7.34771 6.0714 7.48441 6.16958 7.59099C6.26776 7.69757 6.39916 7.76774 6.54234 7.79006L7.25298 17.5334C7.26382 17.9127 7.41693 18.2741 7.68191 18.5458C7.94688 18.8175 8.30435 18.9797 8.68332 19H15.7867C16.1662 18.9804 16.5244 18.8186 16.79 18.5468C17.0556 18.2751 17.2092 17.9132 17.22 17.5334L17.9277 7.79914C18.0802 7.77797 18.22 7.70232 18.3212 7.58615C18.4223 7.46999 18.478 7.32116 18.478 7.16712ZM12.2365 6.21456C12.3661 6.21458 12.4943 6.24146 12.6129 6.29351C12.7316 6.34556 12.8382 6.42164 12.926 6.51696H11.547C11.6346 6.42135 11.7411 6.34507 11.8599 6.29299C11.9786 6.24092 12.1069 6.21421 12.2365 6.21456ZM15.7867 17.7904H8.68332C8.60168 17.7904 8.47467 17.6573 8.45955 17.4457L7.75798 7.81123H16.715L16.0135 17.4457C15.9984 17.6573 15.8714 17.7904 15.7867 17.7904Z" fill="#808080"/>
            </svg>

        </button>

      </li>
    `).join('');
  }

  addItem (title) {
    this.state.items.push({
      id: crypto?.randomUUID() ?? Date.now().toString(),
      title,
      isChecked: false,
    })
    this.saveItemsToLocalStarage();
    this.render();
  }
  deleteItem (id) {
    this.state.items = this.state.items.filter((item) => item.id !==id) 
    this.saveItemsToLocalStarage();
    this.render();
  }
  
  toggleCheckedState (id) {
    this.state.items = this.state.items.map((item) => {
      if (item.id === id) {
        return {
          ...item,
          isChecked: !item.isChecked
        }
      }
      return item;
    });
    this.saveItemsToLocalStarage();
    this.render();
  }
  filter() {
    const queryFormatted = this.state.searchQuery.toLocaleLowerCase();
    this.state.filteredItems = this.state.items.filter(({title})=>{
      const titleFormatted = title.toLowerCase();
      return titleFormatted.includes(queryFormatted)
    })
    this.render();
  }

  resetFilter() {
    this.state.filteredItems = null;
    this.state.searchQuery = '';
    this.render();
  }

  onNewTaskFormSubmit = (event) => {
    event.preventDefault();
    const newTodoItemTitle = this.newTaskInputElement.value;
    if (newTodoItemTitle.trim().length > 0) {
      this.addItem(newTodoItemTitle);
      this.resetFilter();
      this.newTaskInputElement.value = '';
      this.newTaskInputElement.focus(); //чтобы при ручном нажатии возвращался фокус
    }
  }

  onSearchTaskFormSubmit = (event) => {
    event.preventDefault();
  }

  onSearchTaskInputChange = ({target}) => {
    const value = target.value.trim();
    if (value.length > 0) {
      this.state.searchQuery = value;
      this.filter();
    } else {
      this.resetFilter();
    }
  }

  getVisibleItems() {
    let items = this.state.items; //сделали копию данных
    const query = this.state.searchQuery.trim().toLowerCase(); // сделали копию фильтра
    if (query > 0) {
      items = items.filter(({title}) => title.toLowerCase().includes(query));
    }

    if (this.state.statusFilter === 'active') {
      items = items.filter((item) => !item.isChecked);
    }
    if (this.state.statusFilter === 'completed') {
      items = items.filter((item) => item.isChecked);
    }
    return items;
  }

  onClick = ({ target }) => {

    const deleteButton = target.closest(this.selectors.itemDeleteButton); // Находим кнопку, независимо от того, нажали ли на свг или кнопку
    if (!deleteButton) {
      return; // если кнопки нет, выходим из функции
    }

    const itemElement = deleteButton.closest(this.selectors.item); // теперь мы постепенно подбираемся к id чекбокса, только у него есть id
    //но сначала находим элемент, по которому кликнули
    if (!itemElement) {
      return; // если не нашли, выходим из функции
    }

    const itemCheckboxElement = itemElement.querySelector(this.selectors.itemCheckbox); // теперь в найденном элементе ищем чекбокс с айдишником
    if (!itemCheckboxElement) {
      return; //  и снова, если не найден, покидаем функцию
    }

    setTimeout(() => {
      this.deleteItem(itemCheckboxElement.id)
    }, 400);
  }

  onChange = ({target}) => {
    if(target.matches(this.selectors.itemCheckbox)) {
      this.toggleCheckedState(target.id);
    }
  }

  onFilterChange = ({target}) => {
    this.state.statusFilter = target.value; // all | active | completed
    this.render();
  }


  bindEvents() {
    this.newTaskFormElement.addEventListener('submit', this.onNewTaskFormSubmit);
    this.searchTaskFormElement.addEventListener('submit', this.onSearchTaskFormSubmit);
    this.searchTaskInputElement.addEventListener('input', this.onSearchTaskInputChange);  
    this.listElement.addEventListener('click', this.onClick);
    this.listElement.addEventListener('change', this.onChange);
    this.filterSelectElement.addEventListener('change', this.onFilterChange);
  }

}



new Todo()

