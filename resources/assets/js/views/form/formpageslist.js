/**
 * Class FormPagesList extends of Backbone View
 * @author TuProyecto || Desarrollador : @backend01
 * @link http://TuProyecto.com
 */

//Global App Backbone
app || (app = {});

(function ($, window, document, undefined) {
    app.FormPagesList = Backbone.View.extend({
        templateCreatePagination: _.template( $('#container-btn-pages-tpl').html() || ''),
        templateActions: _.template( $('#actions-group-tpl').html() || ''),
        templatePage: _.template( $('#container-pages-tpl').html() || ''),
        templateActionsGroups: _.template( $('#actions-question-tpl').html() || ''),
        events: {
            'click .add-page': 'onAddPages',
        },
        parameters: {
            pages: [],
            codigo_encuesta: '',
        },

        /**
         * Constructor Method
         */
        initialize: function(opts){
            _.bindAll(this, 'beforeRender', 'render', 'afterRender');

            // extends parameters
            if( opts.parameters !== undefined && _.isObject(opts.parameters) ) {
                this.parameters = $.extend({}, this.parameters, opts.parameters);
            }

            var _this = this;
            this.render = _.wrap(this.render, function(render) {

                _this.trigger('beforeRender');

                render();

                _this.trigger('afterRender');

                return _this;
            });

            // Collections

            this.formQuestionGroup = new app.FormQuestionGroupsList();
            this.formQuestionGroup.fetch({data: {formulario: this.parameters.data.codigo_encuesta}, reset: true});

            // Init Wrappers

            this.$titlePagination = $('.title-pagination');

            this.listenTo( this.collection, 'add', this.render );
            this.listenTo( this.collection, 'reset', this.onReset );

            this.listenTo(this.formQuestionGroup, 'reset', this.onResetGroups );
        },

        /*
       * Render View Element
       */
        render: function() {
            this.$titlePagination.html( this.templateCreatePagination );

            return this;
        },

        /**
         * Fires before of run render function
         */
        beforeRender: function () {
            //
        },

        afterRender: function () {
            this.ready();
        },

        /**
         * fires libraries js
         */
        ready: function () {
            var _this = this;

            if( typeof window.initComponent.colorpickerTrigger == 'function' ){
                window.initComponent.colorpickerTrigger();
            }

            if( typeof window.initComponent.icheckTrigger == 'function' ){
                window.initComponent.icheckTrigger();
            }

            if(typeof window.initComponent.select2Trigger == 'function' ){
                window.initComponent.select2Trigger();
            }

            // input mask
            this.$(":input").inputmask();
        },

        onAddPages: function() {
            var page = this.parameters.page;

            this.$el.append(this.templatePage({ pagina: page, codigo_page: page }));

            this.$el.find('.page_' + page).html(this.templateActions( {codigo_page: page } ))
        },

        onAdd: function (model) {
            var page = model.pagina_grupo_pregunta, code_page =  model.codigo_pagina_encuesta, findGroup = '', dataGroup = {};

            findGroup = this.parameters.data.agrupaciones.filter(x => x.codigo_pagina_encuesta == model.codigo_pagina_encuesta);
            _.extend(dataGroup, findGroup[0]);
            this.$el.append(this.templatePage({ pagina: page, codigo_page: code_page }));
            this.$el.find('.page_' + code_page).html( this.templateActions({ codigo_page: code_page }) );
        },

        onReset: function(collection) {
            var paginas = collection.models[0].attributes.paginas;

            this.$el.html('');
            paginas.forEach(this.onAdd, this);
        },

        onAddGroups: function(model) {
            var page = model.get('pagina_grupo_pregunta'), code_page = model.get('codigo_pagina_encuesta'), dataGroup = model.toJSON();

            var view = new app.FormGroup({
                model: model,
                tagName: 'section',
                collection: this.formQuestionGroup,
                parameters: {
                    page: page,
                    grupos: dataGroup,
                }
            });

            this.$el.find('#page_' + code_page).children('.container-group').append(view.render().el);
            this.$el.find('.group_' + dataGroup.codigo_grupo_pregunta_encuesta).html(this.templateActionsGroups( { group: dataGroup.codigo_grupo_pregunta_encuesta } ));
        },

        onResetGroups: function(collection) {

            collection.forEach(this.onAddGroups, this);
        },
    });
})(jQuery, this, this.document);
