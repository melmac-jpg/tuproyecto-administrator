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
            pages: []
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

            // Init Wrappers

            this.$titlePagination = $('.title-pagination');

            this.listenTo( this.collection, 'add', this.render );
            this.listenTo( this.collection, 'reset', this.onReset );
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

        onAddPages: function(e) {
            e.preventDefault();

            var attributes = this.model.toJSON(),
                _this = this;

            var page = 0;
            if (!this.parameters.pages.length) {
                if (attributes.paginas.length) {
                    for (var i = 1; i <= attributes.paginas.length; i++) {
                        _this.parameters.pages.push(1);
                    }
                    this.parameters.pages.push(1);
                } else {
                    this.parameters.pages.push(1);
                }
                page = this.parameters.pages.length;
            } else {
                this.parameters.pages.push(1);
                page = this.parameters.pages.length;
            }

            this.$el.find('.content-pages').append(this.templatePage({ pagina: page }));

            var view = new app.FormGroup({
               el: this.$el,
               model: this.model,
               collection: this.collection,
               parameters: {
                page: page
               }
            });

            view.render();
        },

        onAdd: function (model) {
            var page = model.pagina_grupo_pregunta, findGroup = '', dataGroup = {};

            findGroup = this.parameters.data.agrupaciones.filter(x => x.codigo_pagina_encuesta == model.codigo_pagina_encuesta);
            _.extend(dataGroup, findGroup[0]);
            this.$el.append(this.templatePage({ pagina: page }));
            this.$el.find('.page_' + page).html( this.templateActions({ page: page }) );

            var view = new app.FormGroup({
                model: model,
                tagName: 'section',
                collection: this.formQuestionGroup,
                parameters: {
                    page: page,
                    grupos: dataGroup,
                }
            });

            this.$el.find('#page_' + page).children('.container-group').append(view.render().el);
            this.$el.find('.group_' + dataGroup.codigo_grupo_pregunta_encuesta).html(this.templateActionsGroups( { group: dataGroup.codigo_grupo_pregunta_encuesta } ));
        },

        onReset: function(collection) {
            var paginas = collection.models[0].attributes.paginas;

            this.$el.html('');
            paginas.forEach(this.onAdd, this);
        }
    });
})(jQuery, this, this.document);
